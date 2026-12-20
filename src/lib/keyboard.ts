/** Typing in a field must not trigger single-key shortcuts. */
export function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
}

/** A single-key shortcut: no Ctrl/Cmd/Alt held and not typing in a field. Shift is left to the caller. */
export function isPlainKey(event: KeyboardEvent) {
  return !event.ctrlKey && !event.metaKey && !event.altKey && !isTyping(event.target)
}

const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

/** Ctrl+K, or ⌘K on Apple devices: opens the search palette. */
export function isSearchShortcut(event: KeyboardEvent) {
  return event.key.toLowerCase() === 'k' && (isMac ? event.metaKey : event.ctrlKey) && !event.altKey && !event.shiftKey
}

/** How the search shortcut is written on this device. */
export const SEARCH_SHORTCUT = isMac ? '⌘K' : 'Ctrl K'
