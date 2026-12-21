import { useTranslation } from 'react-i18next'
import type { Topic, TopicAnimation } from '../../../content/types'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import { StepAnimation } from '../../StepAnimation/StepAnimation'
import { SCENES } from '../../StepAnimation/scenes'
import './sections.css'

type Animation = Omit<TopicAnimation, 'text'> & { text: TopicAnimation['text'][keyof TopicAnimation['text']] }

interface Props {
  /** The topic's animations in the current language; with more than one, a switcher picks `index`. */
  animations: Animation[]
  index: number
  onIndexChange: (index: number) => void
  code: Topic['code']
  step: number
  onStepChange: (step: number) => void
}

export function AnimationSection({ animations, index, onIndexChange, code, step, onStepChange }: Props) {
  const { t } = useTranslation()
  const animation = animations[index] ?? animations[0]
  const Scene = SCENES[animation.scene]
  const linkedCode = animation.code ? code[animation.code] : undefined
  if (!Scene) return null
  return (
    <div className="section-stack">
      {animations.length > 1 && (
        <div className="animation-switch" role="group" aria-label={t('animation.choose')}>
          {animations.map((option, i) => (
            <button
              key={option.scene}
              type="button"
              className={i === index ? 'is-active' : undefined}
              aria-pressed={i === index}
              onClick={() => onIndexChange(i)}
            >
              {option.text.name ?? option.text.title}
            </button>
          ))}
        </div>
      )}
      {/* Keyed by scene: switching animations starts the new one fresh instead of morphing the old scene. */}
      <StepAnimation key={animation.scene} title={animation.text.title} captions={animation.text.steps} step={step} onStepChange={onStepChange}>
        <Scene step={step} />
      </StepAnimation>
      {linkedCode && <CodeBlock code={linkedCode} title={t('code.related')} highlightLine={animation.steps[step]?.line} />}
    </div>
  )
}
