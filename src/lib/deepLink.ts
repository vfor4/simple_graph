import { findPath, knowledgeTree } from '../content/tree'

/** The lesson sections, in tab order. */
export const SECTION_IDS = ['explanation', 'examples', 'pitfalls', 'useCases', 'questions'] as const
export type SectionId = (typeof SECTION_IDS)[number]

/**
 * A shareable place in a lesson, kept in the URL hash: `#<topic>`, `#<topic>/<section>` or `#<topic>/<section>/<item>`.
 * Items are 1-based, as shown on screen: `examples/2`, `pitfalls/1`, `useCases/3`, `questions/common-3`, `questions/deep-1`.
 */
export interface DeepLink {
  topicId: string
  section?: SectionId
  item?: string
}

/** The link in a hash, or null if it is empty or names no topic of the tree. */
export function parseHash(hash: string): DeepLink | null {
  const [topicId, section, item] = hash.replace(/^#\/?/, '').split('/').map((part) => {
    try {
      return decodeURIComponent(part)
    } catch {
      return ''
    }
  })
  if (!topicId || findPath(knowledgeTree, topicId).at(-1)?.id !== topicId) return null
  if (!SECTION_IDS.includes(section as SectionId)) return { topicId }
  return { topicId, section: section as SectionId, item: item || undefined }
}

function formatHash({ topicId, section, item }: DeepLink): string {
  const parts = [topicId, ...(section ? [section, ...(item ? [item] : [])] : [])]
  return `#${parts.map(encodeURIComponent).join('/')}`
}

/** Shows the link in the address bar (null clears it) without adding a history entry or firing `hashchange`. */
export function showLink(link: DeepLink | null) {
  const hash = link ? formatHash(link) : ''
  if (hash === location.hash) return
  history.replaceState(history.state, '', `${location.pathname}${location.search}${hash}`)
}

/** The 1-based number at the end of an item (`common-3` → 3), or undefined. */
export function itemNumber(item: string | undefined, prefix = ''): number | undefined {
  if (!item?.startsWith(prefix)) return undefined
  const number = Number(item.slice(prefix.length))
  return Number.isInteger(number) && number > 0 ? number : undefined
}
