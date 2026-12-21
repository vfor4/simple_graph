import { topics } from 'virtual:knowledge-content'
import { knowledgeTree } from '../../content/tree'
import type { TopicText, TreeNode } from '../../content/types'
import type { Language } from '../../i18n'
import type { SearchResult } from './searchIndex'

export type WorkerRequest =
  | { type: 'index'; language: Language; tree: TreeNode; docs: [string, TopicText][] }
  | { type: 'search'; seq: number; language: Language; query: string }

export interface WorkerResponse {
  seq: number
  results: SearchResult[]
}

// Indexing and searching run in a worker (searchWorker.ts): building an index blocks for a few hundred ms.
let worker: Worker | undefined
const pending = new Map<number, (results: SearchResult[]) => void>()
const sent = new Set<Language>()
let seq = 0

function getWorker() {
  if (!worker) {
    worker = new Worker(new URL('./searchWorker.ts', import.meta.url), { type: 'module' })
    worker.addEventListener('message', (event: MessageEvent<WorkerResponse>) => {
      pending.get(event.data.seq)?.(event.data.results)
      pending.delete(event.data.seq)
    })
  }
  return worker
}

/** Sends the lesson texts of `language` to the worker, once. */
function sendTexts(language: Language) {
  if (sent.has(language)) return
  sent.add(language)
  const docs = Object.entries(topics)
    .filter(([id]) => id !== knowledgeTree.id)
    .map(([id, topic]): [string, TopicText] => [id, topic.text[language] ?? topic.text.en])
  getWorker().postMessage({ type: 'index', language, tree: knowledgeTree, docs } satisfies WorkerRequest)
}

/** Has the index of `language` built ahead of time, once the page is idle (it is built off the main thread). */
export function prepareSearch(language: Language): () => void {
  if (sent.has(language)) return () => {}
  const send = () => sendTexts(language)
  if ('requestIdleCallback' in window) {
    const handle = requestIdleCallback(send, { timeout: 3000 })
    return () => cancelIdleCallback(handle)
  }
  const handle = setTimeout(send, 1000)
  return () => clearTimeout(handle)
}

/** See `searchTopics` in searchIndex.ts. */
export function searchTopics(query: string, language: Language): Promise<SearchResult[]> {
  if (!query.trim()) return Promise.resolve([])
  sendTexts(language)
  const id = ++seq
  return new Promise((resolve) => {
    pending.set(id, resolve)
    getWorker().postMessage({ type: 'search', seq: id, language, query } satisfies WorkerRequest)
  })
}
