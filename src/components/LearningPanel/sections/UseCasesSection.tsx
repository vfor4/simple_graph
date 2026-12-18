import { useTranslation } from 'react-i18next'
import type { Topic, TopicText } from '../../../content/types'
import { CodeBlock } from '../../CodeBlock/CodeBlock'
import { RichText } from '../../RichText/RichText'
import './sections.css'

interface Props { useCases: NonNullable<TopicText['useCases']>; code: Topic['code'] }

export function UseCasesSection({ useCases, code }: Props) {
  const { t } = useTranslation()
  return (
    <ol className="item-list">
      {useCases.map((useCase, index) => (
        <li key={index} className="item-card">
          <h4 className="item-title"><span className="item-index">{index + 1}</span>{useCase.title}</h4>
          <p className="section-paragraph"><RichText text={useCase.scenario} /></p>
          <dl className="item-fields">
            <dt className="is-positive">{t('useCase.why')}</dt>
            <dd><RichText text={useCase.why} /></dd>
          </dl>
          {useCase.code && code[useCase.code] && <CodeBlock code={code[useCase.code]} />}
        </li>
      ))}
    </ol>
  )
}
