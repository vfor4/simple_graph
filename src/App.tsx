import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppHeader } from './components/AppHeader/AppHeader'
import { LearningWorkspace, type WorkspaceHandle } from './components/LearningWorkspace/LearningWorkspace'
import { SearchPalette } from './components/SearchPalette/SearchPalette'
import { findPath, knowledgeTree } from './content/tree'
import { readPlace } from './lib/place'
import './App.css'

// The saved place, if its topic still exists (content can change between visits).
const savedPlace = readPlace()
const initialPlace = savedPlace && findPath(knowledgeTree, savedPlace.topicId).at(-1)?.id === savedPlace.topicId ? savedPlace : null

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
        <LearningWorkspace ref={workspace} root={knowledgeTree} initialPlace={initialPlace} focusMode={focusMode} onFocusModeChange={setFocusMode} />
      </section>
      <SearchPalette open={searchOpen} onOpenChange={setSearchOpen} onSelect={(id) => workspace.current?.open(id)} />
      {!focusMode && <footer className="footer"><span>✳</span> {t('app.footer')}</footer>}
    </main>
  )
}
