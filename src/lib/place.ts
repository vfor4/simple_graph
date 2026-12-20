/** Where the learner was: the last topic, whether its lesson was open, and whether focus mode was on. */
export interface Place {
  topicId: string
  open: boolean
  focus: boolean
}

const STORAGE_KEY = 'knowledge-garden.place'

/** The saved place, or null if there is none (or it is unreadable). The topic id is checked by the caller. */
export function readPlace(): Place | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (!value || typeof value !== 'object') return null
    const { topicId, open, focus } = value as Record<string, unknown>
    if (typeof topicId !== 'string') return null
    return { topicId, open: open === true, focus: open === true && focus === true }
  } catch {
    return null
  }
}

export function savePlace(place: Place) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(place))
  } catch {
    // Storage can be unavailable (private mode); the place is then forgotten on reload.
  }
}
