import { motion } from 'motion/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { Language } from '../../i18n'
import { isSearchShortcut } from '../../lib/keyboard'
import { useLearned } from '../../lib/learned'
import { prepareSearch, searchTopics } from './searchClient'
import type { SearchResult, Section, SnippetPart } from './searchIndex'
import './SearchPalette.css'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Opens the chosen topic's lesson. */
  onSelect: (id: string) => void
}

/** Ctrl/⌘ K anywhere (focus mode included) toggles the palette; the header button opens it too. */
export function SearchPalette({ open, onOpenChange, onSelect }: Props) {
  const { i18n } = useTranslation()
  const language = (i18n.resolvedLanguage ?? 'en') as Language
  useEffect(() => prepareSearch(language), [language])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!isSearchShortcut(event)) return
      event.preventDefault()
      onOpenChange(!open)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  if (!open) return null
  return <SearchDialog onClose={() => onOpenChange(false)} onSelect={onSelect} />
}

function SearchDialog({ onClose, onSelect }: { onClose: () => void; onSelect: (id: string) => void }) {
  const { t, i18n } = useTranslation()
  const language = (i18n.resolvedLanguage ?? 'en') as Language
  const dialogRef = useRef<HTMLDialogElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  // Results arrive from the search worker; the previous ones stay until then. `query` = the query they answer.
  const [found, setFound] = useState<{ query: string; results: SearchResult[] }>({ query: '', results: [] })
  const results = found.results
  useEffect(() => {
    let current = true
    void searchTopics(query, language).then((results) => current && setFound({ query, results }))
    return () => {
      current = false
    }
  }, [query, language])
  const learned = useLearned()

  // Modal: the rest of the page is inert while it is open; focus goes back where it was on close.
  useEffect(() => {
    const previous = document.activeElement
    dialogRef.current?.showModal()
    return () => {
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [])

  useEffect(() => setActive(0), [results])
  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const choose = (id: string) => {
    onClose()
    onSelect(id)
  }

  const onKeyDown = (event: ReactKeyboardEvent) => {
    // Keep these keys from the page's own shortcuts (Esc would also close the lesson).
    event.stopPropagation()
    if (event.key === 'Escape' || isSearchShortcut(event.nativeEvent)) {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (results.length) setActive((index) => (index + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length)
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      choose(results[active].id)
    }
  }

  const sectionLabel = (section: Section) =>
    section === 'description' ? null : section === 'reminder' ? t('panel.reminder') : t(`panel.sections.${section}`)

  const optionId = (index: number) => `${listId}-${index}`

  return (
    <dialog
      ref={dialogRef}
      className="search-palette"
      aria-label={t('search.label')}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      // A click on the backdrop lands on the dialog itself.
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.div
        className="search-palette-box"
        initial={{ opacity: 0, y: -8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.16 }}
      >
        <div className="search-palette-field">
          <SearchIcon />
          <input
            className="search-palette-input"
            type="search"
            autoFocus
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-activedescendant={results.length ? optionId(active) : undefined}
            aria-autocomplete="list"
            placeholder={t('search.placeholder')}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
          />
          <button type="button" className="search-palette-esc" onClick={onClose}>
            <kbd>Esc</kbd>
          </button>
        </div>

        {results.length > 0 ? (
          <ul ref={listRef} id={listId} className="search-palette-results" role="listbox" aria-label={t('search.results')}>
            {results.map((result, index) => {
              const label = result.snippet && sectionLabel(result.snippet.section)
              return (
                <li
                  key={result.id}
                  id={optionId(index)}
                  role="option"
                  aria-selected={index === active}
                  className={`search-result${index === active ? ' is-active' : ''}`}
                  // Keep focus in the input.
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseMove={() => index !== active && setActive(index)}
                  onClick={() => choose(result.id)}
                >
                  <div className="search-result-head">
                    <span className="search-result-title"><Highlighted parts={result.titleParts} /></span>
                    {learned.has(result.id) && <span className="search-result-learned" title={t('tree.learned')}>✓</span>}
                  </div>
                  {result.path.length > 0 && <div className="search-result-path">{result.path.join(' › ')}</div>}
                  {result.snippet && (
                    <p className="search-result-snippet">
                      {label && <span className="search-result-section">{label}</span>}
                      <Highlighted parts={result.snippet.parts} />
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="search-palette-empty">{found.query.trim() ? t('search.empty', { query: found.query.trim() }) : t('search.hint')}</p>
        )}

        <div className="search-palette-footer" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> {t('search.keys.move')}</span>
          <span><kbd>↵</kbd> {t('search.keys.open')}</span>
          <span><kbd>Esc</kbd> {t('search.keys.close')}</span>
        </div>
      </motion.div>
    </dialog>
  )
}

function Highlighted({ parts }: { parts: SnippetPart[] }) {
  return parts.map((part, index) => (part.match ? <mark key={index}>{part.text}</mark> : part.text))
}

export function SearchIcon() {
  return (
    <svg className="search-icon" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="m13 13 4 4" />
    </svg>
  )
}
