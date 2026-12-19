import { motion } from 'motion/react'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import './LessonTabs.css'

export const LESSON_TABS = ['concept', 'questions'] as const
export type LessonTab = (typeof LESSON_TABS)[number]

interface Props { value: LessonTab; onChange: (tab: LessonTab) => void; questionCount?: number }

const ICONS: Record<LessonTab, string> = {
  concept: 'M3 4.5C3 3.7 3.7 3 4.5 3H9v14H4.5C3.7 17 3 16.3 3 15.5zM17 4.5C17 3.7 16.3 3 15.5 3H11v14h4.5c.8 0 1.5-.7 1.5-1.5z',
  questions: 'M10 17.5a7.5 7.5 0 1 0-6.6-3.9L3 17l3.4-.5a7.5 7.5 0 0 0 3.6 1zM8 8a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.2v.5M10 13.6v.1',
}

/** Two prominent cards switching between the lesson's Concept and Questions views. */
export function LessonTabs({ value, onChange, questionCount }: Props) {
  const { t } = useTranslation()
  const indicatorId = useId()
  return (
    <div className="lesson-tabs" role="tablist" aria-label={t('panel.tabs.label')}>
      {LESSON_TABS.map((tab) => {
        const selected = value === tab
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`lesson-tab-${tab}`}
            aria-selected={selected}
            aria-controls={`lesson-tabpanel-${tab}`}
            className={`lesson-tab lesson-tab-${tab}`}
            onClick={() => onChange(tab)}
          >
            {selected && <motion.span layoutId={indicatorId} className="lesson-tab-indicator" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="lesson-tab-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20"><path d={ICONS[tab]} /></svg>
            </span>
            <span className="lesson-tab-text">
              <span className="lesson-tab-label">
                {t(`panel.tabs.${tab}`)}
                {tab === 'questions' && !!questionCount && <span className="lesson-tab-badge">{questionCount}</span>}
              </span>
              <span className="lesson-tab-hint">{t(`panel.tabs.${tab}Hint`)}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
