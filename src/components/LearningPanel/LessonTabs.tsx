import { useTranslation } from 'react-i18next'
import './LessonTabs.css'

export const LESSON_TABS = ['concept', 'questions'] as const
export type LessonTab = (typeof LESSON_TABS)[number]

interface Props { value: LessonTab; onChange: (tab: LessonTab) => void }

/** Segmented switch between the lesson's Concept and Questions views. */
export function LessonTabs({ value, onChange }: Props) {
  const { t } = useTranslation()
  return (
    <div className="lesson-tabs" role="tablist" aria-label={t('panel.tabs.label')}>
      {LESSON_TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          role="tab"
          id={`lesson-tab-${tab}`}
          aria-selected={value === tab}
          aria-controls={`lesson-tabpanel-${tab}`}
          className={`lesson-tab lesson-tab-${tab}`}
          onClick={() => onChange(tab)}
        >
          <span className="lesson-tab-dot" aria-hidden="true" />
          {t(`panel.tabs.${tab}`)}
        </button>
      ))}
    </div>
  )
}
