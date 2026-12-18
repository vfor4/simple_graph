import { useTranslation } from 'react-i18next'
import type { Topic, TopicAnimation } from '../../../content/types'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import { StepAnimation } from '../../StepAnimation/StepAnimation'
import { SCENES } from '../../StepAnimation/scenes'
import './sections.css'

interface Props {
  animation: Omit<TopicAnimation, 'text'>
  text: TopicAnimation['text'][keyof TopicAnimation['text']]
  code: Topic['code']
  step: number
  onStepChange: (step: number) => void
}

export function AnimationSection({ animation, text, code, step, onStepChange }: Props) {
  const { t } = useTranslation()
  const Scene = SCENES[animation.scene]
  const linkedCode = animation.code ? code[animation.code] : undefined
  if (!Scene) return null
  return (
    <div className="section-stack">
      <StepAnimation title={text.title} captions={text.steps} step={step} onStepChange={onStepChange}>
        <Scene step={step} />
      </StepAnimation>
      {linkedCode && <CodeBlock code={linkedCode} title={t('code.related')} highlightLine={animation.steps[step]?.line} />}
    </div>
  )
}
