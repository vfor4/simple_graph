import { useTranslation } from 'react-i18next'
import type { Language } from '../i18n'
import { synchronizedTopic } from './topics/synchronized'
import type { TopicModule } from './types'

/** Topics with a full lesson. Topics missing here show only their header and quick reminder. */
const TOPICS: Record<string, TopicModule> = {
  synchronized: synchronizedTopic,
}

export function useTopicContent(id: string) {
  const { i18n } = useTranslation()
  const topic = TOPICS[id]
  if (!topic) return undefined
  const language = (i18n.resolvedLanguage ?? 'en') as Language
  return { definition: topic.definition, text: topic.text[language] ?? topic.text.en }
}
