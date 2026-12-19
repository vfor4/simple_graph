import { AnimatePresence, motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useTopicContent, useTopicText } from '../../content'
import type { TreeNode } from '../../content/tree'
import { RichText } from '../RichText/RichText'
import { TopicIcon } from '../TopicIcon/TopicIcon'
import { QuestionsTab } from './QuestionsTab'
import { SectionTabs, type SectionId } from './SectionTabs'
import { AnimationSection } from './sections/AnimationSection'
import { CodeExamplesSection } from './sections/CodeExamplesSection'
import { ExplanationSection } from './sections/ExplanationSection'
import { PitfallsSection } from './sections/PitfallsSection'
import { UseCasesSection } from './sections/UseCasesSection'

interface Props { trail: TreeNode[]; onClose: () => void; onNavigate: (id: string) => void }

export function TopicDetails({ trail, onClose, onNavigate }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const current = trail[trail.length - 1]
  const ancestors = trail.slice(0, -1)
  const { code, text, animation } = useTopicContent(current.id)
  const [section, setSection] = useState<SectionId>('explanation')
  const [step, setStep] = useState(0)

  // The animation's current line stays highlighted in Code Examples.
  const highlight = animation?.code ? { code: animation.code, line: animation.steps[step]?.line } : undefined

  const sections: { id: SectionId; body?: ReactNode }[] = [
    {
      // Quick reminder, explanation and animation together: the reminder is always there, so this tab is never disabled.
      id: 'explanation',
      body: (
        <>
          <section className="quick-reminder">
            <h3 className="quick-reminder-label">{t('panel.reminder')}</h3>
            <p><RichText text={text?.reminder ?? topic.description(current.id)} /></p>
          </section>
          {text?.explanation && <ExplanationSection explanation={text.explanation} />}
          {animation && (
            <section className="panel-animation">
              <h3 className="panel-subheading">{t('panel.sections.animation')}</h3>
              <AnimationSection animation={animation} text={animation.text} code={code} step={step} onStepChange={setStep} />
            </section>
          )}
        </>
      ),
    },
    {
      id: 'examples',
      body: text?.examples?.length ? <CodeExamplesSection examples={text.examples} code={code} highlight={highlight} /> : undefined,
    },
    {
      id: 'pitfalls',
      body: text?.pitfalls?.length ? <PitfallsSection pitfalls={text.pitfalls} code={code} /> : undefined,
    },
    {
      id: 'useCases',
      body: text?.useCases?.length ? <UseCasesSection useCases={text.useCases} code={code} /> : undefined,
    },
    {
      id: 'questions',
      body: text?.questions?.common?.length || text?.questions?.deep?.length ? <QuestionsTab questions={text.questions!} code={code} /> : undefined,
    },
  ]
  const hasLesson = !!(text?.explanation || animation) || sections.slice(1, -1).some((s) => s.body)
  const active = sections.find((s) => s.id === section) ?? sections[0]

  // A parent topic with no lesson of its own (e.g. Java) only groups its subtopics: show its header, no body.
  const overview = !!current.children?.length && !text?.reminder && !text?.questions && !hasLesson

  return (
    <>
      <header className="panel-header">
        {ancestors.length > 0 && (
          <nav className="breadcrumb" aria-label={t('panel.breadcrumb')}>
            {ancestors.map((node, index) => (
              <span key={node.id} className="breadcrumb-item">
                {index > 0 && <span className="breadcrumb-separator" aria-hidden="true">/</span>}
                <button type="button" className="breadcrumb-link" onClick={() => onNavigate(node.id)}>{topic.title(node.id)}</button>
              </span>
            ))}
          </nav>
        )}
        <div className="panel-title-row">
          <TopicIcon id={current.id} />
          <h2 className="panel-title">{topic.title(current.id)}</h2>
          <button type="button" className="panel-close" onClick={onClose} aria-label={t('panel.close')} title={t('panel.close')}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
          </button>
        </div>
      </header>

      {!overview && (
        <div className="panel-body">
          <SectionTabs
            tabs={sections.map(({ id, body }) => ({ id, disabled: !body }))}
            value={active.id}
            onChange={setSection}
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              className="section-panel"
              role="tabpanel"
              id={`section-tabpanel-${active.id}`}
              aria-labelledby={`section-tab-${active.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              {active.body}
              {active.id === 'explanation' && !hasLesson && <p className="panel-empty">{t('panel.emptyTopic')}</p>}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </>
  )
}
