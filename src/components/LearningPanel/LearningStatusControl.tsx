import { useTranslation } from 'react-i18next'
import { LEARNING_STATUSES, useLearningStatus } from '../../state/learningStatus'
import './LearningStatusControl.css'

export function LearningStatusControl({ topicId }: { topicId: string }) {
  const { t } = useTranslation()
  const [status, setStatus] = useLearningStatus(topicId)
  return (
    <div className="learning-status" role="radiogroup" aria-label={t('status.label')}>
      {LEARNING_STATUSES.map((value) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={status === value}
          className={`status-option status-${value}`}
          onClick={() => setStatus(value)}
        >
          <span className="status-dot-mark" aria-hidden="true" />
          {t(`status.${value}`)}
        </button>
      ))}
    </div>
  )
}
