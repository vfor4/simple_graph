import { buildIndex, searchTopics, type Index } from './searchIndex'
import type { WorkerRequest, WorkerResponse } from './searchClient'

// Builds the indexes and answers searches off the main thread. Messages are handled in order,
// so a language's index always exists before its first search.
const indexes = new Map<string, Index>()

self.addEventListener('message', (event: MessageEvent<WorkerRequest>) => {
  const request = event.data
  if (request.type === 'index') {
    if (!indexes.has(request.language)) indexes.set(request.language, buildIndex(request.tree, request.docs))
    return
  }
  const index = indexes.get(request.language)
  const response: WorkerResponse = { seq: request.seq, results: index ? searchTopics(request.query, index) : [] }
  self.postMessage(response)
})
