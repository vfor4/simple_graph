import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { TopicText } from '../../../content/types'
import { RichText } from '../../RichText/RichText'
import './sections.css'

export function ExplanationSection({ explanation }: { explanation: NonNullable<TopicText['explanation']> }) {
  const { t } = useTranslation()
  const id = useId()
  // Folded by default: the reminder and the animation come first, the long read on demand.
  const [open, setOpen] = useState(false)
  return (
    <section className={`explanation-dropdown${open ? ' is-open' : ''}`}>
      <button type="button" className="explanation-trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen((value) => !value)}>
        <span>{t('panel.sections.explanation')}</span>
        <span className="explanation-chevron" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="explanation-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { type: 'spring', stiffness: 260, damping: 32 }, opacity: { duration: 0.2 } }}
          >
          <div className="section-stack">
            <p className="section-lead"><RichText text={explanation.intro} /></p>

            <div>
              <h4 className="section-subheading">{t('explanation.details')}</h4>
              {explanation.details.map((paragraph, index) => <p key={index} className="section-paragraph"><RichText text={paragraph} /></p>)}
            </div>

            {explanation.note && (
              <aside className="section-note">
                <span className="section-note-label">{t('explanation.note')}</span>
                <p><RichText text={explanation.note} /></p>
              </aside>
            )}

            <div>
              <h4 className="section-subheading">{t('explanation.rules')}</h4>
              <ul className="section-list">{explanation.rules.map((rule, index) => <li key={index}><RichText text={rule} /></li>)}</ul>
            </div>

            <div className="section-takeaways">
              <h4 className="section-subheading">{t('explanation.takeaways')}</h4>
              <ul className="section-list is-check">{explanation.takeaways.map((item, index) => <li key={index}><RichText text={item} /></li>)}</ul>
            </div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
