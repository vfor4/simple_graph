import { useTranslation } from 'react-i18next'
import { SEARCH_SHORTCUT } from '../../lib/keyboard'
import { SearchIcon } from './SearchPalette'

/** Header button that opens the search palette. */
export function SearchButton({ onClick }: { onClick: () => void }) {
  const { t } = useTranslation()
  return (
    <button type="button" className="search-button" aria-label={t('search.open', { key: SEARCH_SHORTCUT })} onClick={onClick}>
      <SearchIcon />
      <span className="search-button-label">{t('search.button')}</span>
      <kbd>{SEARCH_SHORTCUT}</kbd>
    </button>
  )
}
