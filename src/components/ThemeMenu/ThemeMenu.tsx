import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { THEMES, setTheme, useTheme, type Theme } from '../../lib/theme'
import './ThemeMenu.css'

/** A tiny page in the theme's own background with a dot of its accent. */
function Swatch({ theme }: { theme: Theme }) {
  return (
    <span className={`theme-swatch theme-swatch--${theme}`} aria-hidden="true">
      <span className="theme-swatch-dot" />
    </span>
  )
}

/** Header button (current theme's swatch, name and a chevron) that opens a list of the themes; the current one is checked. */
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
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Swatch theme={theme} />
        <span className="theme-menu-current">{t(`theme.short.${theme}`)}</span>
        <svg className="theme-menu-chevron" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4.5 6.5 8 10l3.5-3.5" />
        </svg>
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
                <Swatch theme={value} />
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
