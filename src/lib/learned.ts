import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'knowledge-garden.learned'

const listeners = new Set<() => void>()

function read(): ReadonlySet<string> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return new Set(Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [])
  } catch {
    return new Set()
  }
}

let current = read()

const notify = () => listeners.forEach((listener) => listener())

/** Marks a topic as learned, or unmarks it. Remembered across visits. */
export function toggleLearned(id: string) {
  const next = new Set(current)
  if (!next.delete(id)) next.add(id)
  current = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
  } catch {
    // Storage can be unavailable (private mode); the marks then last for this visit.
  }
  notify()
}

// Another tab changed the marks.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return
  current = read()
  notify()
})

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Ids of the topics marked as learned. */
export const useLearned = () => useSyncExternalStore(subscribe, () => current)
