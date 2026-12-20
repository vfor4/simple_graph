/** Typing in a field must not trigger single-key shortcuts. */
export function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
}

/** A single-key shortcut: no Ctrl/Cmd/Alt held and not typing in a field. Shift is left to the caller. */
export function isPlainKey(event: KeyboardEvent) {
  return !event.ctrlKey && !event.metaKey && !event.altKey && !isTyping(event.target)
}
