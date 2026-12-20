import type { Topic, TopicText } from '../../../content/types'
import { itemNumber } from '../../../lib/deepLink'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import { useLinkTarget } from '../../ShareLink/useLinkTarget'
import './sections.css'

type Example = NonNullable<TopicText['examples']>[number]

interface Props {
  examples: NonNullable<TopicText['examples']>
  code: Topic['code']
  /** Line to highlight in one example, driven by the animation step. */
  highlight?: { code: string; line?: number }
  /** The example a shared link points at (`2` = the second). */
  targetItem?: string
}

export function CodeExamplesSection({ examples, code, highlight, targetItem }: Props) {
  const target = itemNumber(targetItem)
  return (
    <div className="section-stack">
      {examples.map((example, index) => (
        <ExampleBlock
          key={example.code}
          example={example}
          source={code[example.code] ?? ''}
          highlightLine={highlight?.code === example.code ? highlight.line : undefined}
          isTarget={target === index + 1}
        />
      ))}
    </div>
  )
}

interface BlockProps { example: Example; source: string; highlightLine?: number; isTarget: boolean }

function ExampleBlock({ example, source, highlightLine, isTarget }: BlockProps) {
  const { ref, targetClass } = useLinkTarget<HTMLElement>(isTarget)
  return (
    <CodeBlock
      ref={ref}
      className={targetClass.trim() || undefined}
      code={source}
      title={example.title}
      description={example.description}
      highlightLine={highlightLine}
    />
  )
}
