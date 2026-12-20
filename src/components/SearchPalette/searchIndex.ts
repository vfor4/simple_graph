import MiniSearch from 'minisearch'
import { topics } from 'virtual:knowledge-content'
import { findPath, knowledgeTree } from '../../content/tree'
import type { TopicText } from '../../content/types'
import type { Language } from '../../i18n'

/** Where in a lesson a match was found. Order = priority when picking the snippet. */
export const SECTIONS = ['description', 'reminder', 'explanation', 'examples', 'pitfalls', 'useCases', 'questions'] as const
export type Section = (typeof SECTIONS)[number]

const FIELDS = ['title', ...SECTIONS] as const
type Field = (typeof FIELDS)[number]

const BOOST: Record<Field, number> = {
  title: 8,
  description: 3,
  reminder: 3,
  explanation: 1.5,
  examples: 1.5,
  pitfalls: 1.5,
  useCases: 1.5,
  questions: 1,
}

/** One piece of lesson text (a paragraph, an answer point…), used for snippets. */
interface Passage {
  section: Section
  text: string
}

export interface SearchResult {
  id: string
  title: string
  /** Titles of the ancestors, root excluded. */
  path: string[]
  /** Best matching passage, if the match is not only in the title. */
  snippet?: { section: Section; parts: SnippetPart[] }
  /** Words of the title, with the matched ones marked. */
  titleParts: SnippetPart[]
}

export interface SnippetPart {
  text: string
  match: boolean
}

const WORD = /[\p{L}\p{N}\p{M}]+/gu

/** A word without case or accents (Vietnamese included: đ → d). */
function fold(word: string) {
  return word.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase()
}

/** A word without case only. */
const lower = (word: string) => word.normalize('NFC').toLowerCase()

const hasAccent = (word: string) => fold(word) !== lower(word)

/**
 * Accents are optional but respected: "dong" finds "đồng" and "động", "đồng" finds only "đồng".
 * So each word is indexed both as written (lowercased) and folded, and a query word keeps its accents if it has any.
 */
const indexTerms = (word: string) => (hasAccent(word) ? [lower(word), fold(word)] : fold(word))
const queryTerm = (word: string) => (hasAccent(word) ? lower(word) : fold(word))

const tokenize = (text: string) => text.match(WORD) ?? []

function passages(text: TopicText): Passage[] {
  const list: Passage[] = []
  const add = (section: Section, ...texts: (string | undefined)[]) => {
    for (const value of texts) if (value) list.push({ section, text: value.replace(/`/g, '') })
  }
  add('description', text.description)
  add('reminder', text.reminder)
  const explanation = text.explanation
  if (explanation) add('explanation', explanation.intro, ...explanation.details, ...explanation.rules, ...explanation.takeaways, explanation.note)
  text.examples?.forEach((item) => add('examples', item.title, item.description))
  text.pitfalls?.forEach((item) => add('pitfalls', item.title, item.why, item.fix))
  text.useCases?.forEach((item) => add('useCases', item.title, item.scenario, item.why))
  for (const question of [...(text.questions?.common ?? []), ...(text.questions?.deep ?? [])]) {
    add('questions', question.question, ...question.answer)
  }
  return list
}

interface Index {
  search: MiniSearch<Record<Field | 'id', string>>
  titles: Record<string, string>
  passages: Record<string, Passage[]>
  /** Each passage as lowercased words joined by single spaces (with a space on both ends), for phrase matches. */
  phrases: Record<string, string[]>
  /** The same, folded. */
  foldedPhrases: Record<string, string[]>
}

const cache = new Map<Language, Index>()

/** Built once per language, the first time the palette searches in it. */
function indexFor(language: Language): Index {
  let index = cache.get(language)
  if (index) return index
  const search = new MiniSearch<Record<Field | 'id', string>>({
    fields: [...FIELDS],
    tokenize,
    processTerm: indexTerms,
  })
  const titles: Record<string, string> = {}
  const all: Record<string, Passage[]> = {}
  const phrases: Record<string, string[]> = {}
  const foldedPhrases: Record<string, string[]> = {}
  for (const [id, topic] of Object.entries(topics)) {
    if (id === knowledgeTree.id) continue
    const text = topic.text[language] ?? topic.text.en
    titles[id] = text.title
    all[id] = passages(text)
    const doc: Record<Field | 'id', string> = { id, title: text.title, ...emptySections() }
    for (const passage of all[id]) doc[passage.section] += `${passage.text}\n`
    search.add(doc)
    phrases[id] = [text.title, ...all[id].map((passage) => passage.text)].map((value) => phrase(value))
    foldedPhrases[id] = phrases[id].map(fold)
  }
  index = { search, titles, passages: all, phrases, foldedPhrases }
  cache.set(language, index)
  return index
}

const phrase = (text: string, form: (word: string) => string = lower) => ` ${tokenize(text).map(form).join(' ')} `

/** Builds the index of `language` ahead of time, when the browser is idle (building takes a moment). */
export function prepareSearch(language: Language): () => void {
  if (cache.has(language)) return () => {}
  const build = () => void indexFor(language)
  if ('requestIdleCallback' in window) {
    const handle = requestIdleCallback(build, { timeout: 3000 })
    return () => cancelIdleCallback(handle)
  }
  const handle = setTimeout(build, 1000)
  return () => clearTimeout(handle)
}

const emptySections = () => Object.fromEntries(SECTIONS.map((section) => [section, ''])) as Record<Section, string>

/** Whether a lesson word is one of the matched terms (indexed terms: as written or folded). */
const matches = (word: string, terms: ReadonlySet<string>) => terms.has(lower(word)) || terms.has(fold(word))

/** Splits text into words and separators, marking the words in `terms`. */
function mark(text: string, terms: ReadonlySet<string>): SnippetPart[] {
  const parts: SnippetPart[] = []
  let last = 0
  for (const found of text.matchAll(WORD)) {
    if (found.index > last) parts.push({ text: text.slice(last, found.index), match: false })
    parts.push({ text: found[0], match: matches(found[0], terms) })
    last = found.index + found[0].length
  }
  if (last < text.length) parts.push({ text: text.slice(last), match: false })
  return parts
}

const BEFORE = 50
const LENGTH = 170

/** A window of the passage around its first match, cut at word boundaries. */
function excerpt(parts: SnippetPart[]): SnippetPart[] {
  const total = parts.reduce((sum, part) => sum + part.text.length, 0)
  if (total <= LENGTH) return parts
  let offset = 0
  let first = 0
  for (const part of parts) {
    if (part.match) {
      first = offset
      break
    }
    offset += part.text.length
  }
  const start = Math.max(0, Math.min(first - BEFORE, total - LENGTH))
  const end = start + LENGTH
  const window: SnippetPart[] = []
  offset = 0
  for (const part of parts) {
    const from = offset
    offset += part.text.length
    if (from >= start && offset <= end) window.push(part)
  }
  if (start > 0) window.unshift({ text: '…', match: false })
  if (end < total) window.push({ text: '…', match: false })
  return window
}

const MAX_RESULTS = 30
const PHRASE_BONUS = 4
const PREFIX_PHRASE_BONUS = 1.5

/**
 * Topics matching every word of `query`, best first. The last word may be unfinished (a prefix: "concur");
 * words of 5+ letters tolerate one typo ("hasmap"), of 9+ two. Short words (most Vietnamese syllables) must be
 * exact, or "dong bo" would also find "long", "boxing"…
 */
export function searchTopics(query: string, language: Language): SearchResult[] {
  if (!tokenize(query).length) return []
  const index = indexFor(language)
  // Topics where the words appear together, in order, come first ("lop con" = "lớp con", before "lớp … con…").
  // The exact phrase counts most; one whose last word is still being typed ("lớp config…") counts less.
  const typed = phrase(query, queryTerm).trimEnd()
  const accents = tokenize(query).some(hasAccent)
  const bonus = (id: string) => {
    if (!typed.includes(' ', 1)) return 1
    // Typed with accents: compare as written; without: compare folded.
    const texts = (accents ? index.phrases : index.foldedPhrases)[id]
    if (texts.some((text) => text.includes(`${typed} `))) return PHRASE_BONUS
    return texts.some((text) => text.includes(typed)) ? PREFIX_PHRASE_BONUS : 1
  }
  const hits = index.search.search(query, {
    processTerm: queryTerm,
    boost: BOOST,
    combineWith: 'AND',
    // A whole word beats a word that only starts with the typed one ("con" → "con" before "container").
    weights: { prefix: 0.1, fuzzy: 0.4 },
    prefix: (term, index, terms) => index === terms.length - 1 && (terms.length === 1 || term.length >= 2),
    fuzzy: (term) => (term.length >= 9 ? 2 : term.length >= 5 ? 1 : false),
  })
  const ranked = hits
    .map((hit) => ({ hit, score: hit.score * bonus(String(hit.id)) }))
    .sort((a, b) => b.score - a.score)
  return ranked.slice(0, MAX_RESULTS).map(({ hit }) => {
    const id = String(hit.id)
    const terms = new Set(hit.terms)
    const sections = new Set(Object.values(hit.match).flat())
    // The passage with the most of the matched words; on a tie, the first one (more important section).
    let best: { passage: Passage; score: number } | undefined
    for (const passage of index.passages[id]) {
      if (!sections.has(passage.section)) continue
      const score = new Set(tokenize(passage.text).filter((word) => matches(word, terms)).map(fold)).size
      if (score > (best?.score ?? 0)) best = { passage, score }
    }
    // A title-only match still shows the description, for context.
    const passage = best?.passage ?? index.passages[id].find((item) => item.section === 'description')
    return {
      id,
      title: index.titles[id],
      path: findPath(knowledgeTree, id).slice(1, -1).map((node) => index.titles[node.id] ?? node.id),
      titleParts: mark(index.titles[id], terms),
      snippet: passage && { section: passage.section, parts: excerpt(mark(passage.text, terms)) },
    }
  })
}
