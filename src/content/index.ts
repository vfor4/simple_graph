import { useTranslation } from 'react-i18next'
import { topics } from 'virtual:knowledge-content'
import type { Language } from '../i18n'
import { ANIMATIONS } from './animations'

function useLanguage(): Language {
  const { i18n } = useTranslation()
  return (i18n.resolvedLanguage ?? 'en') as Language
}

/** Title and description of any topic in the current language. */
export function useTopicText() {
  const language = useLanguage()
  const text = (id: string) => topics[id]?.text[language] ?? topics[id]?.text.en
  return {
    title: (id: string) => text(id)?.title ?? id,
    description: (id: string) => text(id)?.description ?? '',
  }
}

/** Lesson of a topic in the current language: its text, its code files and its animations (often none or one). */
export function useTopicContent(id: string) {
  const language = useLanguage()
  const topic = topics[id]
  const animations = [ANIMATIONS[id] ?? []].flat()
  return {
    code: topic?.code ?? {},
    text: topic?.text[language] ?? topic?.text.en,
    animations: animations.map((animation) => ({ ...animation, text: animation.text[language] ?? animation.text.en })),
  }
}
