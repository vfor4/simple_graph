import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useTopicContent, useTopicText } from '../../content'
import type { TreeNode } from '../../content/tree'
import { RichText } from '../RichText/RichText'
import { TopicIcon } from '../TopicIcon/TopicIcon'
import { Accordion } from './Accordion'
import { LessonTabs, type LessonTab } from './LessonTabs'
import { QuestionsTab } from './QuestionsTab'
import { AnimationSection } from './sections/AnimationSection'
import { CodeExamplesSection } from './sections/CodeExamplesSection'
import { ExplanationSection } from './sections/ExplanationSection'
import { PitfallsSection } from './sections/PitfallsSection'
import { UseCasesSection } from './sections/UseCasesSection'

type SectionId = 'animation' | 'explanation' | 'examples' | 'pitfalls' | 'useCases'

interface Props { trail: TreeNode[]; onClose: () => void; onNavigate: (id: string) => void }

export function TopicDetails({ trail, onClose, onNavigate }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const current = trail[trail.length - 1]
  const ancestors = trail.slice(0, -1)
  const { code, text, animation } = useTopicContent(current.id)
  const [openSections, setOpenSections] = useState<Set<SectionId>>(() => new Set())
  const [step, setStep] = useState(0)
  const [tab, setTab] = useState<LessonTab>('concept')

  const toggle = (id: SectionId) =>
    setOpenSections((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  // While the animation is open, the matching line is also highlighted in Code Examples.
  const highlight = animation?.code && openSections.has('animation') ? { code: animation.code, line: animation.steps[step]?.line } : undefined

  const sections: { id: SectionId; meta?: string; body?: ReactNode }[] = [
    {
      id: 'animation',
      meta: animation && t('panel.counts.steps', { count: animation.steps.length }),
      body: animation && (
        <AnimationSection animation={animation} text={animation.text} code={code} step={step} onStepChange={setStep} />
      ),
    },
    { id: 'explanation', body: text?.explanation && <ExplanationSection explanation={text.explanation} /> },
    {
      id: 'examples',
      meta: text?.examples && t('panel.counts.examples', { count: text.examples.length }),
      body: text?.examples?.length ? <CodeExamplesSection examples={text.examples} code={code} highlight={highlight} /> : undefined,
    },
    {
      id: 'pitfalls',
      meta: text?.pitfalls && t('panel.counts.items', { count: text.pitfalls.length }),
      body: text?.pitfalls?.length ? <PitfallsSection pitfalls={text.pitfalls} code={code} /> : undefined,
    },
    {
      id: 'useCases',
      meta: text?.useCases && t('panel.counts.items', { count: text.useCases.length }),
      body: text?.useCases?.length ? <UseCasesSection useCases={text.useCases} code={code} /> : undefined,
    },
  ]

  // A parent topic with no lesson of its own (e.g. Java) only groups its subtopics: show its header, no body.
  const overview = !!current.children?.length && !text?.reminder && !text?.questions && sections.every((section) => !section.body)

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
        {!overview && <LessonTabs value={tab} onChange={setTab} questionCount={(text?.questions?.common?.length ?? 0) + (text?.questions?.deep?.length ?? 0)} />}
      </header>

      {!overview && (
        <div className="panel-body" role="tabpanel" id={`lesson-tabpanel-${tab}`} aria-labelledby={`lesson-tab-${tab}`}>
          {tab === 'concept' ? (
            <>
              <section className="quick-reminder">
                <h3 className="quick-reminder-label">{t('panel.reminder')}</h3>
                <p><RichText text={text?.reminder ?? topic.description(current.id)} /></p>
              </section>

              {sections.map(({ id, meta, body }) => (
                <Accordion
                  key={id}
                  title={t(`panel.sections.${id}`)}
                  meta={meta}
                  open={openSections.has(id)}
                  disabled={!body}
                  onToggle={() => toggle(id)}
                >
                  {body}
                </Accordion>
              ))}

              {sections.every((section) => !section.body) && <p className="panel-empty">{t('panel.emptyTopic')}</p>}
            </>
          ) : text?.questions ? (
            <QuestionsTab questions={text.questions} code={code} />
          ) : (
            <p className="panel-empty">{t('panel.emptyQuestions')}</p>
          )}
        </div>
      )}
    </>
  )
}
