import { motion } from 'motion/react'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import './SectionTabs.css'

export type SectionId = 'explanation' | 'examples' | 'pitfalls' | 'useCases' | 'questions'

export interface SectionTab { id: SectionId; disabled?: boolean }

interface Props { tabs: SectionTab[]; value: SectionId; onChange: (id: SectionId) => void }

/** Underlined tab strip switching between the lesson's sections. Keys 1–5 pick a tab (handled in TopicDetails). */
export function SectionTabs({ tabs, value, onChange }: Props) {
  const { t } = useTranslation()
  const indicatorId = useId()
  return (
    <div className="section-tabs" role="tablist" aria-label={t('panel.sections.label')}>
      {tabs.map(({ id, disabled }, index) => {
        const selected = value === id
        return (
          <button
            key={id}
            type="button"
            role="tab"
            id={`section-tab-${id}`}
            aria-selected={selected}
            aria-controls={`section-tabpanel-${id}`}
            aria-disabled={disabled || undefined}
            className={`section-tab${disabled ? ' is-disabled' : ''}`}
            title={t('panel.sections.shortcut', { key: index + 1 })}
            aria-keyshortcuts={String(index + 1)}
            onClick={() => !disabled && onChange(id)}
          >
            <span className="section-tab-label">{t(`panel.sections.${id}`)}</span>
            {selected && <motion.span layoutId={indicatorId} className="section-tab-indicator" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          </button>
        )
      })}
    </div>
  )
}
