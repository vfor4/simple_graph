import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { THEMES, setTheme, useTheme, type Theme } from '../../lib/theme'
import './ThemeMenu.css'

function ThemeIcon({ theme }: { theme: Theme }) {
  return (
    <svg className="theme-icon" viewBox="0 0 16 16" aria-hidden="true">
      {theme === 'light' ? (
        <>
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06" />
        </>
      ) : theme === 'sepia' ? (
        <path d="M8 4.2C6.6 3.1 4.6 2.7 2 2.8v9.4c2.6-.1 4.6.3 6 1.4 1.4-1.1 3.4-1.5 6-1.4V2.8c-2.6-.1-4.6.3-6 1.4ZM8 4.2v9.4" />
      ) : theme === 'academic' ? (
        <path d="M1.5 6 8 3l6.5 3L8 9 1.5 6ZM4.2 7.3v3.4c1 .9 2.3 1.4 3.8 1.4s2.8-.5 3.8-1.4V7.3M14.5 6v4" />
      ) : theme === 'dark' ? (
        <path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1Z" />
      ) : (
        <path d="M8 1.8c.4 2.4 3.9 4 3.9 7.6A3.9 3.9 0 0 1 8 13.3a3.9 3.9 0 0 1-3.9-3.9c0-1.6.8-2.6 1.6-3.4.2 1.3.8 2 1.6 2.2C7 6.4 7.2 3.9 8 1.8Z" />
      )}
    </svg>
  )
}

/** Header button that opens a list of the themes; the current one is checked. */
export function ThemeMenu() {
  const { t } = useTranslation()
  const theme = useTheme()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  // Close on a click outside the menu.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Opening moves focus to the current theme.
  useEffect(() => {
    if (open) itemRefs.current[THEMES.indexOf(theme)]?.focus()
    // Only on open (not on `theme`): picking with the keyboard shouldn't move focus again.
  }, [open])

  const close = () => {
    setOpen(false)
    buttonRef.current?.focus()
  }

  const pick = (value: Theme) => {
    setTheme(value)
    close()
  }

  // Keys inside the open menu stay here, so Esc or F don't also reach the page's shortcuts.
  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    event.stopPropagation()
    const index = itemRefs.current.findIndex((item) => item === document.activeElement)
    const focusAt = (i: number) => itemRefs.current[(i + THEMES.length) % THEMES.length]?.focus()
    if (event.key === 'Escape') close()
    else if (event.key === 'ArrowDown') focusAt(index + 1)
    else if (event.key === 'ArrowUp') focusAt(index - 1)
    else if (event.key === 'Home') focusAt(0)
    else if (event.key === 'End') focusAt(THEMES.length - 1)
    else if (event.key === 'Tab') setOpen(false)
    else return
    if (event.key !== 'Tab') event.preventDefault()
  }

  const label = t('theme.label')
  return (
    <div className="theme-menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="theme-menu-button"
        aria-label={`${label}: ${t(`theme.name.${theme}`)}`}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <ThemeIcon theme={theme} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="theme-menu-list"
            role="menu"
            aria-label={label}
            onKeyDown={onMenuKeyDown}
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.14 }}
          >
            {THEMES.map((value, i) => (
              <button
                key={value}
                ref={(element) => {
                  itemRefs.current[i] = element
                }}
                type="button"
                role="menuitemradio"
                aria-checked={value === theme}
                tabIndex={-1}
                className="theme-menu-item"
                onClick={() => pick(value)}
              >
                <span className={`theme-swatch theme-swatch--${value}`} aria-hidden="true">
                  <span className="theme-swatch-dot" />
                </span>
                <span className="theme-menu-name">{t(`theme.name.${value}`)}</span>
                <svg className="theme-menu-check" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3.5 8.5l3 3 6-7" />
                </svg>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
