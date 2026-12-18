import { AnimatePresence, motion } from 'motion/react'
import { useId, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import './Accordion.css'

interface Props {
  title: string
  meta?: string
  open: boolean
  disabled?: boolean
  onToggle: () => void
  children: ReactNode
}

export function Accordion({ title, meta, open, disabled, onToggle, children }: Props) {
  const { t } = useTranslation()
  const id = useId()
  return (
    <section className={`accordion${open ? ' is-open' : ''}${disabled ? ' is-disabled' : ''}`}>
      <h3 className="accordion-heading">
        <button
          type="button"
          className="accordion-trigger"
          aria-expanded={open}
          aria-controls={id}
          aria-disabled={disabled || undefined}
          onClick={() => !disabled && onToggle()}
        >
          <span className="accordion-title">{title}</span>
          <span className="accordion-meta">{disabled ? t('panel.comingSoon') : meta}</span>
          <span className="accordion-chevron" aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="accordion-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { type: 'spring', stiffness: 260, damping: 32 }, opacity: { duration: 0.2 } }}
          >
            <div className="accordion-content">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
