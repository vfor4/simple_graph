import { useTranslation } from 'react-i18next'
import type { Topic, TopicText } from '../../../content/types'
import { itemNumber } from '../../../lib/deepLink'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import { RichText } from '../../RichText/RichText'
import { useLinkTarget } from '../../ShareLink/useLinkTarget'
import './sections.css'

type UseCase = NonNullable<TopicText['useCases']>[number]

interface Props {
  useCases: NonNullable<TopicText['useCases']>
  code: Topic['code']
  /** The use case a shared link points at (`2` = the second). */
  targetItem?: string
}

export function UseCasesSection({ useCases, code, targetItem }: Props) {
  const target = itemNumber(targetItem)
  return (
    <ol className="item-list">
      {useCases.map((useCase, index) => (
        <UseCaseCard key={index} number={index + 1} useCase={useCase} code={code} isTarget={target === index + 1} />
      ))}
    </ol>
  )
}

interface CardProps { number: number; useCase: UseCase; code: Topic['code']; isTarget: boolean }

function UseCaseCard({ number, useCase, code, isTarget }: CardProps) {
  const { t } = useTranslation()
  const { ref, targetClass } = useLinkTarget<HTMLLIElement>(isTarget)
  return (
    <li ref={ref} className={`item-card${targetClass}`}>
      <h4 className="item-title">
        <span className="item-index">{number}</span>
        {useCase.title}
      </h4>
      <p className="section-paragraph"><RichText text={useCase.scenario} /></p>
      <dl className="item-fields">
        <dt className="is-positive">{t('useCase.why')}</dt>
        <dd><RichText text={useCase.why} /></dd>
      </dl>
      {useCase.code && code[useCase.code] && <CodeBlock code={code[useCase.code]} />}
    </li>
  )
}
