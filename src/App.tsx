import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppHeader } from './components/AppHeader/AppHeader'
import { LearningWorkspace } from './components/LearningWorkspace/LearningWorkspace'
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
  return (
    <main className={`app-frame${focusMode ? ' is-focus' : ''}`}>
      {!focusMode && <AppHeader />}
      <section className="workspace">
        <LearningWorkspace root={knowledgeTree} initialPlace={initialPlace} focusMode={focusMode} onFocusModeChange={setFocusMode} />
      </section>
      {!focusMode && <footer className="footer"><span>✳</span> {t('app.footer')}</footer>}
    </main>
  )
}
