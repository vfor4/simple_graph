import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppHeader } from './components/AppHeader/AppHeader'
import { LearningWorkspace, type WorkspaceHandle } from './components/LearningWorkspace/LearningWorkspace'
import { SearchPalette } from './components/SearchPalette/SearchPalette'
import { findPath, knowledgeTree } from './content/tree'
import { parseHash } from './lib/deepLink'
import { readPlace } from './lib/place'
import './App.css'

// A shared link (#topic/section/item) wins over the saved place; the saved place counts if its topic still exists
// (content can change between visits).
const initialLink = parseHash(location.hash)
const savedPlace = readPlace()
const initialPlace = initialLink
  ? { topicId: initialLink.topicId, open: true, focus: false }
  : savedPlace && findPath(knowledgeTree, savedPlace.topicId).at(-1)?.id === savedPlace.topicId ? savedPlace : null

export default function App() {
  const { t } = useTranslation()
  // Focus mode: only the open lesson is shown; the header, footer and tree step aside.
  const [focusMode, setFocusMode] = useState(initialPlace?.focus ?? false)
  const [searchOpen, setSearchOpen] = useState(false)
  const workspace = useRef<WorkspaceHandle>(null)
  return (
    <main className={`app-frame${focusMode ? ' is-focus' : ''}`}>
      {!focusMode && <AppHeader onSearch={() => setSearchOpen(true)} />}
      <section className="workspace">
        <LearningWorkspace ref={workspace} root={knowledgeTree} initialPlace={initialPlace} initialLink={initialLink} focusMode={focusMode} onFocusModeChange={setFocusMode} />
      </section>
      <SearchPalette open={searchOpen} onOpenChange={setSearchOpen} onSelect={(id) => workspace.current?.open(id)} />
      {!focusMode && <footer className="footer"><span>✳</span> {t('app.footer')}</footer>}
    </main>
  )
}
