import type { TopicDefinition, TopicText } from '../../../content/types'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import './sections.css'

interface Props {
  examples: NonNullable<TopicText['examples']>
  code: TopicDefinition['code']
  /** Line to highlight in one example, driven by the animation step. */
  highlight?: { codeId: string; line?: number }
}

export function CodeExamplesSection({ examples, code, highlight }: Props) {
  return (
    <div className="section-stack">
      {examples.map((example) => (
        <CodeBlock
          key={example.codeId}
          code={code[example.codeId] ?? ''}
          title={example.title}
          description={example.description}
          highlightLine={highlight?.codeId === example.codeId ? highlight.line : undefined}
        />
      ))}
    </div>
  )
}
