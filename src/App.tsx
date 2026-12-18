import { useTranslation } from 'react-i18next'
import { AppHeader } from './components/AppHeader/AppHeader'
import { LearningWorkspace } from './components/LearningWorkspace/LearningWorkspace'
import { knowledgeTree } from './content/tree'
import './App.css'

export default function App() {
  const { t } = useTranslation()
  return (
    <main className="app-frame">
      <AppHeader />
      <section className="workspace">
        <LearningWorkspace root={knowledgeTree} />
      </section>
      <footer className="footer"><span>✳</span> {t('app.footer')}</footer>
    </main>
  )
}
