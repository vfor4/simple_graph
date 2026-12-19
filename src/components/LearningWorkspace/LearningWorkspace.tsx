import { motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { findPath, type TreeNode } from '../../content/tree'
import { spring } from '../../lib/motion'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { KnowledgeTree } from '../KnowledgeTree'
import type { TreeView } from '../KnowledgeTree/KnowledgeTree'
import { compactTreeWidth, OUTLINE_SIDEBAR_WIDTH } from '../KnowledgeTree/layout'
import { LearningPanel } from '../LearningPanel/LearningPanel'
import './LearningWorkspace.css'

const PANEL_GAP = 16
const VIEW_KEY = 'knowledge-garden.treeView'

function storedView(): TreeView {
  try {
    const stored = localStorage.getItem(VIEW_KEY)
    // 'graph' is the name the map had before the path view got its own button.
    return stored === 'graph' ? 'map' : stored === 'map' || stored === 'path' ? stored : 'outline'
  } catch {
    return 'outline'
  }
}

/**
 * Owns navigation state: which topic is focused in the tree and whether its lesson panel is open.
 * Panel closed: the tree is a whole-tree map. Panel open: the map collapses into the path to the focused
 * topic in a narrow navigation strip, and the panel takes the rest.
 */
export function LearningWorkspace({ root }: { root: TreeNode }) {
  const [focusId, setFocusId] = useState(root.id)
  const [panelOpen, setPanelOpen] = useState(false)
  const [view, setView] = useState(storedView)
  const changeView = useCallback((next: TreeView) => {
    setView(next)
    // The map is the overview: it has no lesson beside it.
    if (next === 'map') setPanelOpen(false)
    try {
      localStorage.setItem(VIEW_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit.
    }
  }, [])
  const trail = useMemo(() => findPath(root, focusId), [root, focusId])
  // Below this width the panel is a drawer over the tree (see LearningPanel.css), so the tree keeps its width.
  const narrow = useMediaQuery('(max-width: 999px)')
  const docked = panelOpen && !narrow
  // A leaf has no subtopics column, so the tree shrinks further and the panel widens.
  // In list view the outline becomes a fixed-width sidebar.
  const treeWidth = view === 'outline' ? OUTLINE_SIDEBAR_WIDTH : compactTreeWidth(!trail[trail.length - 1].children?.length)

  // Selecting a topic opens its lesson; selecting the topic whose lesson is already open closes it.
  const select = useCallback(
    (id: string) => {
      if (panelOpen && id === focusId) {
        setPanelOpen(false)
        return
      }
      setFocusId(id)
      setPanelOpen(true)
      // Opening a topic from the map collapses it into that topic's path.
      if (view === 'map') setView('path')
    },
    [panelOpen, focusId, view],
  )

  // Esc closes the panel; the tree stays in its current view.
  useEffect(() => {
    if (!panelOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPanelOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panelOpen])

  return (
    <div className="learning-workspace">
      <motion.div className="tree-column" initial={false} animate={{ width: docked ? treeWidth : '100%' }} transition={spring}>
        <KnowledgeTree root={root} focusId={focusId} onSelect={select} compact={panelOpen}
          view={view}
          onViewChange={changeView}
        />
      </motion.div>
      <LearningPanel
        open={panelOpen}
        trail={trail}
        dockedLeft={narrow ? undefined : treeWidth + PANEL_GAP}
        onClose={() => setPanelOpen(false)}
        onNavigate={select}
      />
    </div>
  )
}
