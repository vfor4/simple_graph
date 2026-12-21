import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useTopicContent, useTopicText } from '../../content'
import { leafIds, nextLesson, previousLesson, type TreeNode } from '../../content/tree'
import { showLink, type DeepLink } from '../../lib/deepLink'
import { isPlainKey } from '../../lib/keyboard'
import { toggleLearned, useLearned } from '../../lib/learned'
import { RichText } from '../RichText/RichText'
import { TopicIcon } from '../TopicIcon/TopicIcon'
import { QuestionsTab } from './QuestionsTab'
import { SectionTabs, type SectionId } from './SectionTabs'
import { AnimationSection } from './sections/AnimationSection'
import { CodeExamplesSection } from './sections/CodeExamplesSection'
import { ExplanationSection } from './sections/ExplanationSection'
import { PitfallsSection } from './sections/PitfallsSection'
import { UseCasesSection } from './sections/UseCasesSection'

interface Props {
  trail: TreeNode[]
  focusMode: boolean
  onFocusModeChange: (focusMode: boolean) => void
  onClose: () => void
  onNavigate: (id: string) => void
  /** A shared link into this lesson: the section to show first and the item to bring into view. */
  target?: DeepLink
}

export function TopicDetails({ trail, focusMode, onFocusModeChange, onClose, onNavigate, target }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const current = trail[trail.length - 1]
  const ancestors = trail.slice(0, -1)
  const { code, text, animations } = useTopicContent(current.id)
  // A topic can have several animations (e.g. one per algorithm); one is shown at a time.
  const [animationIndex, setAnimationIndex] = useState(0)
  const animation = animations[animationIndex] ?? animations[0]
  const [section, setSection] = useState<SectionId>(target?.section ?? 'explanation')
  // The linked item is shown once, on arrival: choosing another section forgets it.
  const [targetItem, setTargetItem] = useState(target?.section ? target.item : undefined)
  // The item named in the address bar: the linked one, then the question last opened.
  const [urlItem, setUrlItem] = useState(targetItem)
  const chooseSection = (id: SectionId) => {
    setSection(id)
    setTargetItem(undefined)
    setUrlItem(undefined)
  }
  // Opening a question puts it in the address bar; closing it goes back to the section.
  const questionToggled = (key: string, opened: boolean) => setUrlItem((item) => (opened ? key : item === key ? undefined : item))
  const [step, setStep] = useState(0)
  const learnedIds = useLearned()
  // Only leaves are marked; a parent's progress is counted from its leaves.
  const markable = !current.children?.length
  const learned = learnedIds.has(current.id)
  const previous = previousLesson(trail[0], current.id)
  const next = nextLesson(trail[0], current.id, learnedIds)

  // The animation's current line stays highlighted in Code Examples.
  const highlight = animation?.code ? { code: animation.code, line: animation.steps[step]?.line } : undefined

  const sections: { id: SectionId; body?: ReactNode }[] = [
    {
      // Quick reminder, animation and (folded) explanation together: the reminder is always there, so this tab is never disabled.
      id: 'explanation',
      body: (
        <>
          <section className="quick-reminder">
            <h3 className="quick-reminder-label">{t('panel.reminder')}</h3>
            <p><RichText text={text?.reminder ?? topic.description(current.id)} /></p>
          </section>
          {animation && (
            <section className="panel-animation">
              <h3 className="panel-subheading">{t('panel.sections.animation')}</h3>
              <AnimationSection
                animations={animations}
                index={animationIndex}
                onIndexChange={(index) => { setAnimationIndex(index); setStep(0) }}
                code={code}
                step={step}
                onStepChange={setStep}
              />
            </section>
          )}
          {text?.explanation && <ExplanationSection explanation={text.explanation} />}
        </>
      ),
    },
    {
      id: 'examples',
      body: text?.examples?.length ? (
        <CodeExamplesSection examples={text.examples} code={code} highlight={highlight} targetItem={targetItem} />
      ) : undefined,
    },
    {
      id: 'pitfalls',
      body: text?.pitfalls?.length ? <PitfallsSection pitfalls={text.pitfalls} code={code} targetItem={targetItem} /> : undefined,
    },
    {
      id: 'useCases',
      body: text?.useCases?.length ? <UseCasesSection useCases={text.useCases} code={code} targetItem={targetItem} /> : undefined,
    },
    {
      id: 'questions',
      body: text?.questions?.common?.length || text?.questions?.deep?.length ? (
        <QuestionsTab questions={text.questions!} code={code} targetItem={targetItem} onToggle={questionToggled} />
      ) : undefined,
    },
  ]
  const hasLesson = !!(text?.explanation || animation) || sections.slice(1, -1).some((s) => s.body)
  // A link can name a section this lesson does not have: show the explanation instead.
  const active = sections.find((s) => s.id === section && s.body) ?? sections[0]
  const tabs = sections.map(({ id, body }) => ({ id, disabled: !body }))
  const sectionLink: DeepLink = { topicId: current.id, section: active.id === 'explanation' ? undefined : active.id }

  // Keys 1–5 switch sections, in tab order. A lesson that is fading out (switching topics) no longer listens.
  const present = useIsPresent()
  useEffect(() => {
    if (!present) return
    const onKey = (event: KeyboardEvent) => {
      const tab = tabs[Number(event.key) - 1]
      if (!tab || tab.disabled || !isPlainKey(event)) return
      event.preventDefault()
      chooseSection(tab.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // The address bar follows the section shown and its item (linked, or the question last opened).
  // A lesson that is fading out leaves it to the next one.
  useEffect(() => {
    if (present) showLink({ ...sectionLink, item: sectionLink.section && urlItem })
  }, [present, sectionLink.topicId, sectionLink.section, urlItem])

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
          <div className="panel-actions">
            {/* In focus mode the tree (and its progress) is hidden, so the overall count shows here. */}
            {focusMode && (
              <span className="panel-learned-count">
                {t('panel.learnedCount', { done: leafIds(trail[0]).filter((id) => learnedIds.has(id)).length, total: leafIds(trail[0]).length })}
              </span>
            )}
            <button
              type="button"
              className="panel-close"
              onClick={() => onFocusModeChange(!focusMode)}
              aria-pressed={focusMode}
              aria-label={t('panel.focus.label')}
              aria-keyshortcuts="F"
            >
              {focusMode ? (
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" /></svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" /></svg>
              )}
            </button>
            <button type="button" className="panel-close" onClick={onClose} aria-label={t('panel.close')} title={t('panel.close')}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
          </div>
        </div>
      </header>

      {!overview && (
        <div className="panel-body">
          <SectionTabs
            tabs={tabs}
            value={active.id}
            onChange={chooseSection}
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

      {(markable || previous || next) && (
        <footer className="panel-footer">
          {previous && (
            <button
              type="button"
              className="panel-step is-previous"
              onClick={() => onNavigate(previous.id)}
              aria-label={t('panel.previous', { topic: topic.title(previous.id) })}
            >
              <span className="panel-step-arrow" aria-hidden="true">←</span>
              <span className="panel-step-title">{topic.title(previous.id)}</span>
            </button>
          )}
          {markable && (
            <button
              type="button"
              className={`panel-learned${learned ? ' is-learned' : ''}`}
              onClick={() => toggleLearned(current.id)}
              aria-pressed={learned}
              title={learned ? t('panel.learned.undo') : undefined}
            >
              <span className="panel-learned-check" aria-hidden="true">✓</span>
              {learned ? t('panel.learned.done') : t('panel.learned.mark')}
            </button>
          )}
          {next && (
            <button
              type="button"
              className="panel-step is-next"
              onClick={() => onNavigate(next.id)}
              aria-label={t('panel.next', { topic: topic.title(next.id) })}
            >
              <span className="panel-step-title">{topic.title(next.id)}</span>
              <span className="panel-step-arrow" aria-hidden="true">→</span>
            </button>
          )}
        </footer>
      )}
    </>
  )
}
