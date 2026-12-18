/**
 * Reads the `content/` folder (the topic "database"), validates it and returns the tree and topics.
 * Runs at build time only: from the Vite plugin and from `npm run check:content`.
 *
 * Folder rules:
 *   content/                              the root of the tree (id "root"); also holds schema/ and README.md
 *     <lang>.yaml                         the root's title and description, see schema/lesson.schema.json
 *     <topic>/                            top-level topics (java, spring, ...); the folder name is the topic id
 *       topic.yaml                        required, see schema/topic.schema.json
 *       <lang>.yaml                       required for every language in src/i18n/locales
 *       code/<name>.java                  optional, referenced from <lang>.yaml as `code: <name>`
 *       <subtopic>/                       same structure as <topic>/
 */
import { readdirSync, readFileSync, existsSync, type Dirent } from 'node:fs'
import { basename, dirname, join, relative } from 'node:path'
import Ajv, { type ErrorObject, type ValidateFunction } from 'ajv'
import { parseDocument } from 'yaml'

export interface ContentNode { id: string; children?: ContentNode[] }
export interface ContentTopic { code: Record<string, string>; text: Record<string, LessonFile> }
export interface LoadedContent {
  tree: ContentNode
  topics: Record<string, ContentTopic>
  /** Every [verify: note] mark in the text, as "file: field: note", for the admin to check. */
  verify: string[]
}

/** Shape of a validated <lang>.yaml (kept loose here; the app has the precise types). */
type LessonFile = Record<string, unknown> & {
  examples?: { code: string }[]
  pitfalls?: { code?: string }[]
  useCases?: { code?: string }[]
  questions?: Partial<Record<QuestionGroup, { code?: string }[]>>
}

export class ContentError extends Error {
  readonly problems: string[]
  constructor(problems: string[]) {
    super(`Invalid content (${problems.length} problem${problems.length === 1 ? '' : 's'}):\n${problems.map((p) => `  - ${p}`).join('\n')}`)
    this.name = 'ContentError'
    this.problems = problems
  }
}

const TOPIC_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const CODE_FILE = /^([A-Za-z][A-Za-z0-9]*)\.java$/
const SCHEMA_DIR = 'schema'
/** Id of the root topic (the content folder itself). No topic folder may use it. */
export const ROOT_ID = 'root'
/** Entries in the content folder that are not topic data. */
const ROOT_EXTRAS = new Set([SCHEMA_DIR, 'README.md'])
const CODE_DIR = 'code'
const TOPIC_FILE = 'topic.yaml'
/** Sections that must have the same number of items in every language. */
const LIST_SECTIONS = ['examples', 'pitfalls', 'useCases'] as const
const SECTIONS = ['reminder', 'explanation', ...LIST_SECTIONS] as const
/** Groups of the questions section; each must also have the same number of items in every language. */
const QUESTION_GROUPS = ['common', 'deep'] as const
type QuestionGroup = (typeof QUESTION_GROUPS)[number]
/** Inline mark for a statement that still needs checking: [verify: note]. */
const VERIFY_MARK = /\[verify:\s*([^\]]*)\]/g

/** Languages are the locale files of the UI: src/i18n/locales/<lang>.json. */
export function readLanguages(localesDir: string): string[] {
  return readdirSync(localesDir).filter((name) => name.endsWith('.json')).map((name) => basename(name, '.json')).sort()
}

export function loadContent(contentDir: string, languages: string[]): LoadedContent {
  const problems: string[] = []
  const display = (path: string) => relative(dirname(contentDir), path).replaceAll('\\', '/')
  const report = (path: string, message: string) => problems.push(`${display(path)}: ${message}`)

  const ajv = new Ajv({ allErrors: true })
  const compile = (file: string) => ajv.compile(JSON.parse(readFileSync(join(contentDir, SCHEMA_DIR, file), 'utf8')))
  const validateTopic = compile('topic.schema.json')
  const validateLesson = compile('lesson.schema.json')

  const readYaml = (file: string, validate: ValidateFunction): unknown => {
    const doc = parseDocument(readFileSync(file, 'utf8'), { prettyErrors: true })
    if (doc.errors.length) {
      // Later syntax errors are usually caused by the first one, so only that one is reported.
      report(file, `invalid YAML: ${doc.errors[0].message.trim()}`)
      return undefined
    }
    const data: unknown = doc.toJS()
    if (!validate(data)) {
      validate.errors?.forEach((error) => report(file, describe(error)))
      return undefined
    }
    return data
  }

  const topics: Record<string, ContentTopic> = {}
  const verify: string[] = []
  const usedBy = new Map<string, string>()

  /** The content folder itself is the root topic: no topic.yaml, may also hold schema/ and README.md. */
  function loadTopic(dir: string, isRoot = false): { node: ContentNode; order: number } {
    const id = isRoot ? ROOT_ID : basename(dir)
    if (!isRoot && !TOPIC_ID.test(id)) report(dir, `folder name "${id}" is not a valid topic id (use lowercase letters, digits and single dashes)`)
    const previous = usedBy.get(id)
    if (previous) report(dir, `topic id "${id}" is already used by ${previous}`)
    else usedBy.set(id, display(dir))

    const entries = readdirSync(dir, { withFileTypes: true }).filter((entry) => !(isRoot && ROOT_EXTRAS.has(entry.name)))
    const languageFiles = languages.map((language) => `${language}.yaml`)
    const expectedFiles = new Set(isRoot ? languageFiles : [TOPIC_FILE, ...languageFiles])
    for (const entry of entries) {
      if (entry.isFile() && !expectedFiles.has(entry.name)) {
        report(join(dir, entry.name), `unexpected file (this folder holds ${[...expectedFiles].join(', ')}, a ${CODE_DIR}/ folder and subtopic folders)`)
      }
    }

    const meta = isRoot ? { order: 0 } : (readYaml(join(dir, TOPIC_FILE), validateTopic) as { order: number } | undefined)
    const code = loadCode(join(dir, CODE_DIR))

    const text: Record<string, LessonFile> = {}
    for (const language of languages) {
      const file = join(dir, `${language}.yaml`)
      if (!existsSync(file)) {
        report(file, 'missing: every topic needs a text file for every language')
        continue
      }
      const lesson = readYaml(file, validateLesson) as LessonFile | undefined
      if (!lesson) continue
      checkCodeRefs(file, lesson, code)
      collectVerifyMarks(file, lesson)
      text[language] = lesson
    }
    checkLanguagesMatch(dir, text)
    topics[id] = { code, text }

    const children = entries
      .filter((entry) => entry.isDirectory() && entry.name !== CODE_DIR)
      .filter((entry) => hasTopicFile(dir, entry))
      .map((entry) => loadTopic(join(dir, entry.name)))
      .sort((a, b) => a.order - b.order || a.node.id.localeCompare(b.node.id))
      .map((child) => child.node)

    return { node: children.length ? { id, children } : { id }, order: meta?.order ?? 0 }
  }

  function hasTopicFile(parent: string, entry: Dirent): boolean {
    const found = existsSync(join(parent, entry.name, TOPIC_FILE))
    if (!found) report(join(parent, entry.name), `folder has no ${TOPIC_FILE} (every subfolder except ${CODE_DIR}/ is a topic)`)
    return found
  }

  function loadCode(dir: string): Record<string, string> {
    const code: Record<string, string> = {}
    if (!existsSync(dir)) return code
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const match = CODE_FILE.exec(entry.name)
      if (!entry.isFile() || !match) {
        report(join(dir, entry.name), 'code/ may only hold .java files named with letters and digits, such as block.java')
        continue
      }
      const source = readFileSync(join(dir, entry.name), 'utf8').replace(/\r\n?/g, '\n').replace(/\s+$/, '')
      if (!source) report(join(dir, entry.name), 'file is empty')
      code[match[1]] = source
    }
    return code
  }

  function checkCodeRefs(file: string, lesson: LessonFile, code: Record<string, string>) {
    for (const section of LIST_SECTIONS) {
      lesson[section]?.forEach((item, index) => {
        if (item.code !== undefined && !(item.code in code)) {
          report(file, `${section}[${index}].code "${item.code}" has no file ${CODE_DIR}/${item.code}.java`)
        }
      })
    }
    for (const group of QUESTION_GROUPS) {
      lesson.questions?.[group]?.forEach((item, index) => {
        if (item.code !== undefined && !(item.code in code)) {
          report(file, `questions.${group}[${index}].code "${item.code}" has no file ${CODE_DIR}/${item.code}.java`)
        }
      })
    }
    const exampleCodes = lesson.examples?.map((example) => example.code) ?? []
    const repeated = exampleCodes.filter((name, index) => exampleCodes.indexOf(name) !== index)
    if (repeated.length) report(file, `examples use the same code more than once: ${[...new Set(repeated)].join(', ')}`)
  }

  /** Every language must have the same sections, with the same number of items, as the first language. */
  function checkLanguagesMatch(dir: string, text: Record<string, LessonFile>) {
    const [reference, ...others] = languages.filter((language) => text[language])
    if (!reference) return
    const shape = (lesson: LessonFile, section: string) => {
      const value = lesson[section]
      return value === undefined ? 'missing' : Array.isArray(value) ? `${value.length} item(s)` : 'present'
    }
    const questionShape = (lesson: LessonFile, group: QuestionGroup) => shape((lesson.questions ?? {}) as LessonFile, group)
    for (const language of others) {
      const compare = (name: string, expected: string, actual: string) => {
        if (expected !== actual) report(join(dir, `${language}.yaml`), `${name} is ${actual}, but in ${reference}.yaml it is ${expected}`)
      }
      for (const section of SECTIONS) compare(section, shape(text[reference], section), shape(text[language], section))
      for (const group of QUESTION_GROUPS) {
        compare(`questions.${group}`, questionShape(text[reference], group), questionShape(text[language], group))
      }
    }
  }

  function collectVerifyMarks(file: string, value: unknown, path = '') {
    if (typeof value === 'string') {
      for (const match of value.matchAll(VERIFY_MARK)) verify.push(`${display(file)}: ${path}: ${match[1].trim() || '(no note)'}`)
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => collectVerifyMarks(file, item, `${path}[${index}]`))
    } else if (value && typeof value === 'object') {
      for (const [key, item] of Object.entries(value)) collectVerifyMarks(file, item, path ? `${path}.${key}` : key)
    }
  }

  if (!existsSync(contentDir)) throw new ContentError([`${display(contentDir)}: folder not found`])
  const { node: tree } = loadTopic(contentDir, true)
  if (!tree.children) report(contentDir, 'no topics yet: add a topic folder with a topic.yaml')
  if (problems.length) throw new ContentError(problems)
  return { tree, topics, verify }
}

/** Turns an Ajv error into "pitfalls[1]: missing required field "why"". */
function describe(error: ErrorObject): string {
  const where = error.instancePath.split('/').slice(1).reduce((path, part) => (/^\d+$/.test(part) ? `${path}[${part}]` : path ? `${path}.${part}` : part), '')
  const prefix = where ? `${where}: ` : ''
  switch (error.keyword) {
    case 'required': return `${prefix}missing required field "${error.params.missingProperty}"`
    case 'additionalProperties': return `${prefix}unknown field "${error.params.additionalProperty}"`
    case 'type': return `${prefix}must be ${error.params.type === 'integer' ? 'a whole number' : `a ${error.params.type}`}`
    case 'minLength': return `${prefix}must not be empty`
    case 'minItems': return `${prefix}must have at least ${error.params.limit} item(s)`
    case 'pattern': return `${prefix}must be a code file name without .java, such as block`
    default: return `${prefix}${error.message ?? 'is invalid'}`
  }
}
