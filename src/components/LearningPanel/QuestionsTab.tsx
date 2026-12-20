import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { isPlainKey } from '../../lib/keyboard'
import { useLinkTarget } from '../ShareLink/useLinkTarget'
import type { Question, Topic, TopicText } from '../../content/types'
import { CodeBlock } from '../CodeBlock/CodeBlock'
import { RichText } from '../RichText/RichText'
import './QuestionsTab.css'

const GROUPS = ['common', 'deep'] as const

interface Props {
  questions: NonNullable<TopicText['questions']>
  code: Topic['code']
  /** The question a shared link points at, as `<group>-<number>` (`common-3` = the third most asked). */
  targetItem?: string
  /** A question was opened or closed by the learner (key as in a link: `common-3`). */
  onToggle?: (key: string, opened: boolean) => void
}

/** Numbered interview questions in two groups; each answer stays hidden until its question is opened. */
export function QuestionsTab({ questions, code, targetItem, onToggle }: Props) {
  const { t } = useTranslation()
  // Keys are 1-based, as numbered on screen, and double as the item of a shared link.
  const keys = GROUPS.flatMap((group) => (questions[group] ?? []).map((_, index) => `${group}-${index + 1}`))
  const target = targetItem && keys.includes(targetItem) ? targetItem : undefined
  // A linked question arrives with its answer open.
  const [open, setOpen] = useState<Set<string>>(() => new Set(target ? [target] : []))
  const allOpen = keys.length > 0 && keys.every((key) => open.has(key))

  const toggle = (key: string) => {
    onToggle?.(key, !open.has(key))
    setOpen((previous) => {
      const next = new Set(previous)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  // Space opens the next hidden answer and brings it into view, so a whole quiz needs no mouse.
  // On a focused button Space keeps its usual meaning (pressing it); once every answer is open it scrolls again.
  const listRef = useRef<HTMLDivElement>(null)
  const present = useIsPresent()
  useEffect(() => {
    if (!present) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== ' ' || event.shiftKey || !isPlainKey(event)) return
      if (event.target instanceof Element && event.target.closest('button, a, [role="tab"]')) return
      const key = keys.find((k) => !open.has(k))
      if (!key) return
      event.preventDefault()
      setOpen((previous) => new Set(previous).add(key))
      onToggle?.(key, true)
      // After the answer has started to unfold.
      window.setTimeout(() => listRef.current?.querySelector(`[data-question="${key}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 260)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="questions" ref={listRef}>
      <div className="questions-toolbar">
        <p className="questions-hint">{t('questions.hint')}</p>
        <button type="button" className="questions-toggle-all" onClick={() => {
          // Hiding them all closes the question in the address bar too.
          if (allOpen) keys.forEach((key) => onToggle?.(key, false))
          setOpen(allOpen ? new Set() : new Set(keys))
        }}>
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
                const key = `${group}-${index + 1}`
                return (
                  <QuestionCard
                    key={key}
                    id={key}
                    number={index + 1}
                    question={question}
                    code={code}
                    open={open.has(key)}
                    isTarget={key === target}
                    onToggle={() => toggle(key)}
                  />
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}

interface CardProps {
  id: string
  number: number
  question: Question
  code: Topic['code']
  open: boolean
  isTarget: boolean
  onToggle: () => void
}

function QuestionCard({ id: key, number, question, code, open, isTarget, onToggle }: CardProps) {
  const id = useId()
  const { ref, targetClass } = useLinkTarget<HTMLLIElement>(isTarget)
  return (
    <li ref={ref} className={`question-card${open ? ' is-open' : ''}${targetClass}`} data-question={key}>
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
