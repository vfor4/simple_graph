import { useTranslation } from 'react-i18next'
import type { Topic, TopicText } from '../../../content/types'
import { itemNumber } from '../../../lib/deepLink'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import { RichText } from '../../RichText/RichText'
import { useLinkTarget } from '../../ShareLink/useLinkTarget'
import './sections.css'

type Pitfall = NonNullable<TopicText['pitfalls']>[number]

interface Props {
  pitfalls: NonNullable<TopicText['pitfalls']>
  code: Topic['code']
  /** The pitfall a shared link points at (`2` = the second). */
  targetItem?: string
}

export function PitfallsSection({ pitfalls, code, targetItem }: Props) {
  const target = itemNumber(targetItem)
  return (
    <ol className="item-list">
      {pitfalls.map((pitfall, index) => (
        <PitfallCard key={index} number={index + 1} pitfall={pitfall} code={code} isTarget={target === index + 1} />
      ))}
    </ol>
  )
}

interface CardProps { number: number; pitfall: Pitfall; code: Topic['code']; isTarget: boolean }

function PitfallCard({ number, pitfall, code, isTarget }: CardProps) {
  const { t } = useTranslation()
  const { ref, targetClass } = useLinkTarget<HTMLLIElement>(isTarget)
  return (
    <li ref={ref} className={`item-card is-pitfall${targetClass}`}>
      <h4 className="item-title">
        <span className="item-index">{number}</span>
        {pitfall.title}
      </h4>
      <dl className="item-fields">
        <dt>{t('pitfall.why')}</dt>
        <dd><RichText text={pitfall.why} /></dd>
        <dt className="is-positive">{t('pitfall.fix')}</dt>
        <dd><RichText text={pitfall.fix} /></dd>
      </dl>
      {pitfall.code && code[pitfall.code] && <CodeBlock code={code[pitfall.code]} />}
    </li>
  )
}
