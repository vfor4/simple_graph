import type { Topic, TopicText } from '../../../content/types'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import './sections.css'

interface Props {
  examples: NonNullable<TopicText['examples']>
  code: Topic['code']
  /** Line to highlight in one example, driven by the animation step. */
  highlight?: { code: string; line?: number }
}

export function CodeExamplesSection({ examples, code, highlight }: Props) {
  return (
    <div className="section-stack">
      {examples.map((example) => (
        <CodeBlock
          key={example.code}
          code={code[example.code] ?? ''}
          title={example.title}
          description={example.description}
          highlightLine={highlight?.code === example.code ? highlight.line : undefined}
        />
      ))}
    </div>
  )
}
