import { useSyncExternalStore } from 'react'

export const LEARNING_STATUSES = ['notStarted', 'learning', 'learned'] as const
export type LearningStatus = (typeof LEARNING_STATUSES)[number]

const STORAGE_KEY = 'knowledge-garden.status'
const listeners = new Set<() => void>()

function read(): Record<string, LearningStatus> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

let statuses = read()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function setStatus(id: string, status: LearningStatus) {
  statuses = { ...statuses, [id]: status }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses))
  listeners.forEach((listener) => listener())
}

/** Per-topic learning status, persisted in localStorage and shared by every component that reads it. */
export function useLearningStatus(id: string) {
  const all = useSyncExternalStore(subscribe, () => statuses)
  return [all[id] ?? 'notStarted', (status: LearningStatus) => setStatus(id, status)] as const
}
