import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { RichText } from '../RichText/RichText'
import './StepAnimation.css'

const STEP_DURATION = 2400

interface Props {
  title?: string
  /** One caption per step. */
  captions: string[]
  step: number
  onStepChange: (step: number) => void
  /** The scene for the current step; it animates itself from `step`. */
  children: ReactNode
}

/** Reusable, user-controlled step player: never autoplays. */
export function StepAnimation({ title, captions, step, onStepChange, children }: Props) {
  const { t } = useTranslation()
  const [playing, setPlaying] = useState(false)
  const last = captions.length - 1

  useEffect(() => {
    if (!playing) return
    if (step >= last) { setPlaying(false); return }
    const timer = window.setTimeout(() => onStepChange(step + 1), STEP_DURATION)
    return () => window.clearTimeout(timer)
  }, [playing, step, last, onStepChange])

  const go = (next: number) => { setPlaying(false); onStepChange(Math.min(Math.max(next, 0), last)) }
  const togglePlay = () => {
    if (playing) return setPlaying(false)
    if (step >= last) onStepChange(0)
    setPlaying(true)
  }

  return (
    <div className="step-animation">
      {title && <p className="step-title">{title}</p>}
      <div className="step-stage">{children}</div>

      <div className="step-caption" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <RichText text={captions[step] ?? ''} />
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="step-controls">
        <div className="step-buttons">
          <button type="button" className="step-button" onClick={() => go(0)} aria-label={t('animation.reset')} title={t('animation.reset')}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6.5A5 5 0 1 1 3 9" /><path d="M3 3v3.5h3.5" /></svg>
          </button>
          <button type="button" className="step-button" onClick={() => go(step - 1)} disabled={step === 0} aria-label={t('animation.previous')} title={t('animation.previous')}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5" /></svg>
          </button>
          <button type="button" className="step-button is-primary" onClick={togglePlay} aria-label={playing ? t('animation.pause') : t('animation.play')}>
            {playing
              ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4v8M10 4v8" /></svg>
              : <svg viewBox="0 0 16 16" aria-hidden="true"><path className="fill" d="M5.5 3.8v8.4L12 8z" /></svg>}
            <span>{playing ? t('animation.pause') : t('animation.play')}</span>
          </button>
          <button type="button" className="step-button" onClick={() => go(step + 1)} disabled={step === last} aria-label={t('animation.next')} title={t('animation.next')}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" /></svg>
          </button>
        </div>

        <div className="step-indicator">
          <div className="step-dots">
            {captions.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`step-dot${index === step ? ' is-current' : index < step ? ' is-done' : ''}`}
                onClick={() => go(index)}
                aria-label={t('animation.goTo', { step: index + 1 })}
                aria-current={index === step ? 'step' : undefined}
              />
            ))}
          </div>
          <span>{t('animation.step', { current: step + 1, total: captions.length })}</span>
        </div>
      </div>
    </div>
  )
}
