import { useTranslation } from 'react-i18next'
import { SearchButton } from '../SearchPalette/SearchButton'
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher'
import { ThemeMenu } from '../ThemeMenu/ThemeMenu'
import './AppHeader.css'

export function AppHeader({ onSearch }: { onSearch: () => void }) {
  const { t } = useTranslation()
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label={t('app.home')}>
        <span className="brand-mark">✳</span>
        <span>{t('app.name')}</span>
      </a>
      <div className="topbar-right">
        <SearchButton onClick={onSearch} />
        <LanguageSwitcher />
        <ThemeMenu />
      </div>
    </header>
  )
}
