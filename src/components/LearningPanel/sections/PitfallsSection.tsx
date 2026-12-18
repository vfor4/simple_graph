import { useTranslation } from 'react-i18next'
import type { Topic, TopicText } from '../../../content/types'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import { RichText } from '../../RichText/RichText'
import './sections.css'

interface Props { pitfalls: NonNullable<TopicText['pitfalls']>; code: Topic['code'] }

export function PitfallsSection({ pitfalls, code }: Props) {
  const { t } = useTranslation()
  return (
    <ol className="item-list">
      {pitfalls.map((pitfall, index) => (
        <li key={index} className="item-card is-pitfall">
          <h4 className="item-title"><span className="item-index">{index + 1}</span>{pitfall.title}</h4>
          <dl className="item-fields">
            <dt>{t('pitfall.why')}</dt>
            <dd><RichText text={pitfall.why} /></dd>
            <dt className="is-positive">{t('pitfall.fix')}</dt>
            <dd><RichText text={pitfall.fix} /></dd>
          </dl>
          {pitfall.code && code[pitfall.code] && <CodeBlock code={code[pitfall.code]} />}
        </li>
      ))}
    </ol>
  )
}
