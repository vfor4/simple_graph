import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useTopicContent } from '../../content'
import type { TreeNode } from '../../data/tree'
import { useTopicText } from '../../i18n/useTopicText'
import { RichText } from '../RichText/RichText'
import { TopicIcon } from '../TopicIcon/TopicIcon'
import { Accordion } from './Accordion'
import { LearningStatusControl } from './LearningStatusControl'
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
  const content = useTopicContent(current.id)
  const [openSections, setOpenSections] = useState<Set<SectionId>>(() => new Set())
  const [step, setStep] = useState(0)

  const toggle = (id: SectionId) =>
    setOpenSections((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const definition = content?.definition
  const text = content?.text
  const code = definition?.code ?? {}
  const animation = definition?.animation
  // While the animation is open, the matching line is also highlighted in Code Examples.
  const highlight = animation?.codeId && openSections.has('animation') ? { codeId: animation.codeId, line: animation.steps[step]?.line } : undefined

  const sections: { id: SectionId; meta?: string; body?: ReactNode }[] = [
    {
      id: 'animation',
      meta: text?.animation && t('panel.counts.steps', { count: text.animation.steps.length }),
      body: animation && text?.animation && (
        <AnimationSection animation={animation} text={text.animation} code={code} step={step} onStepChange={setStep} />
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

  return (
    <>
      {/* Only this bar is sticky, so the reading area stays large while scrolling. */}
      <div className="panel-topbar">
        <nav className="breadcrumb" aria-label={t('panel.breadcrumb')}>
          {ancestors.map((node, index) => (
            <span key={node.id} className="breadcrumb-item">
              {index > 0 && <span className="breadcrumb-separator" aria-hidden="true">/</span>}
              <button type="button" className="breadcrumb-link" onClick={() => onNavigate(node.id)}>{topic.title(node.id)}</button>
            </span>
          ))}
        </nav>
        <button type="button" className="panel-close" onClick={onClose} aria-label={t('panel.close')} title={t('panel.close')}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
        </button>
      </div>

      <header className="panel-header">
        <div className="panel-title-row">
          <TopicIcon id={current.id} />
          <h2 className="panel-title">{topic.title(current.id)}</h2>
        </div>
        <p className="panel-description">{topic.description(current.id)}</p>
        <LearningStatusControl topicId={current.id} />
      </header>

      <div className="panel-body">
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

        {!content && <p className="panel-empty">{t('panel.emptyTopic')}</p>}
      </div>
    </>
  )
}
