import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Question, Topic, TopicText } from '../../content/types'
import { CodeBlock } from '../CodeBlock/CodeBlock'
import { RichText } from '../RichText/RichText'
import './QuestionsTab.css'

const GROUPS = ['common', 'deep'] as const

interface Props { questions: NonNullable<TopicText['questions']>; code: Topic['code'] }

/** Numbered interview questions in two groups; each answer stays hidden until its question is opened. */
export function QuestionsTab({ questions, code }: Props) {
  const { t } = useTranslation()
  const keys = GROUPS.flatMap((group) => (questions[group] ?? []).map((_, index) => `${group}-${index}`))
  const [open, setOpen] = useState<Set<string>>(() => new Set())
  const allOpen = keys.length > 0 && keys.every((key) => open.has(key))

  const toggle = (key: string) =>
    setOpen((previous) => {
      const next = new Set(previous)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  return (
    <div className="questions">
      <div className="questions-toolbar">
        <p className="questions-hint">{t('questions.hint')}</p>
        <button type="button" className="questions-toggle-all" onClick={() => setOpen(allOpen ? new Set() : new Set(keys))}>
          {t(allOpen ? 'questions.hideAll' : 'questions.showAll')}
        </button>
      </div>

      {GROUPS.map((group) => {
        const list = questions[group]
        if (!list?.length) return null
        return (
          <section key={group} className={`questions-group is-${group}`}>
            <h3 className="questions-group-title">
              {t(`questions.groups.${group}`)}
              <span className="questions-group-count">{list.length}</span>
            </h3>
            <ol className="questions-list">
              {list.map((question, index) => {
                const key = `${group}-${index}`
                return (
                  <QuestionCard key={key} number={index + 1} question={question} code={code} open={open.has(key)} onToggle={() => toggle(key)} />
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}

interface CardProps { number: number; question: Question; code: Topic['code']; open: boolean; onToggle: () => void }

function QuestionCard({ number, question, code, open, onToggle }: CardProps) {
  const id = useId()
  return (
    <li className={`question-card${open ? ' is-open' : ''}`}>
      <button type="button" className="question-trigger" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span className="question-number">{number}</span>
        <span className="question-text"><RichText text={question.question} /></span>
        <span className="question-chevron" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="question-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { type: 'spring', stiffness: 260, damping: 32 }, opacity: { duration: 0.2 } }}
          >
            <div className="question-answer-content">
              <ul className="question-points">
                {question.answer.map((point, index) => <li key={index}><RichText text={point} /></li>)}
              </ul>
              {question.code && code[question.code] && <CodeBlock code={code[question.code]} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}
