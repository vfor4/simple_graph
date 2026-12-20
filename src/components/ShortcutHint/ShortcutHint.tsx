import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { isPlainKey, SEARCH_SHORTCUT } from '../../lib/keyboard'
import './ShortcutHint.css'

const STORAGE_KEY = 'knowledge-garden.shortcutHint'

const SHORTCUTS = [
  { keys: ['F', 'Esc'], action: 'leave' },
  { keys: ['←', '→'], action: 'topic' },
  { keys: ['↑', '↓'], action: 'scroll' },
  { keys: ['1–5'], action: 'section' },
  { keys: ['Space'], action: 'answer' },
  { keys: [SEARCH_SHORTCUT], action: 'search' },
] as const

function hiddenForGood() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'hidden'
  } catch {
    return false
  }
}

/**
 * Small card listing the focus-mode shortcuts. Mounted while focus mode is on, so it shows on every entry until
 * "Don't show again" is chosen; after that only the / key brings it back, and it toggles the card at any time.
 */
export function ShortcutHint() {
  const { t } = useTranslation()
  const titleId = useId()
  const [visible, setVisible] = useState(() => !hiddenForGood())

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // The / key, alone or with Shift (= ?), or ? wherever a layout puts it.
      if ((event.key !== '?' && event.code !== 'Slash') || !isPlainKey(event)) return
      event.preventDefault()
      setVisible((value) => !value)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const neverShow = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'hidden')
    } catch {
      // Storage can be unavailable (private mode); then it is only hidden for now.
    }
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        // Not modal and never takes keyboard focus: the shortcuts it describes keep working while it is open.
        <motion.section
          className="shortcut-hint"
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
        >
          <h3 id={titleId} className="shortcut-hint-title">{t('shortcuts.title')}</h3>
          <ul className="shortcut-hint-list">
            {SHORTCUTS.map(({ keys, action }) => (
              <li key={action}>
                <span className="shortcut-hint-keys">
                  {keys.map((key) => <kbd key={key}>{key === 'Space' ? t('shortcuts.space') : key}</kbd>)}
                </span>
                <span>{t(`shortcuts.actions.${action}`)}</span>
              </li>
            ))}
          </ul>
          <p className="shortcut-hint-reopen">{t('shortcuts.reopen')}</p>
          <div className="shortcut-hint-buttons">
            <button type="button" className="shortcut-hint-never" onClick={neverShow}>{t('shortcuts.never')}</button>
            <button type="button" className="shortcut-hint-ok" onClick={() => setVisible(false)}>{t('shortcuts.ok')}</button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
