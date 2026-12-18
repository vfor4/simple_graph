import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import vi from './locales/vi.json'

export const LANGUAGES = ['en', 'vi'] as const
export type Language = (typeof LANGUAGES)[number]

const STORAGE_KEY = 'knowledge-garden.language'

// English is the source of truth: `satisfies` fails the build if vi.json misses a key.
const resources = {
  en: { translation: en },
  vi: { translation: vi satisfies typeof en },
}

const isLanguage = (value: string | null): value is Language => LANGUAGES.includes(value as Language)

function detectLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (isLanguage(stored)) return stored
  return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en'
}

const syncDocument = (language: string) => {
  document.documentElement.lang = language
  document.title = i18n.t('app.title')
}

i18n.on('languageChanged', (language) => {
  localStorage.setItem(STORAGE_KEY, language)
  syncDocument(language)
})

void i18n.use(initReactI18next).init({
  resources,
  lng: detectLanguage(),
  fallbackLng: 'en',
  supportedLngs: LANGUAGES,
  interpolation: { escapeValue: false }, // React already escapes
})
syncDocument(i18n.language)

export default i18n
