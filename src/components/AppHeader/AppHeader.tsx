import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher'
import { ThemeToggle } from '../ThemeToggle/ThemeToggle'
import './AppHeader.css'

export function AppHeader() {
  const { t } = useTranslation()
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label={t('app.home')}>
        <span className="brand-mark">✳</span>
        <span>{t('app.name')}</span>
      </a>
      <div className="topbar-right">
        <span className="topbar-status"><span className="status-dot" />{t('app.tagline')}</span>
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  )
}
