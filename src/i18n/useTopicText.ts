import { useTranslation } from 'react-i18next'

/** Topic titles and descriptions live in the locale files under `topics.<id>`. */
export function useTopicText() {
  const { t, i18n } = useTranslation()
  return {
    title: (id: string) => t(`topics.${id}.title`, { defaultValue: id }),
    description: (id: string) =>
      i18n.exists(`topics.${id}.description`) ? t(`topics.${id}.description`) : t('tree.fallbackDescription'),
  }
}
