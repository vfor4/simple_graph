import { motion } from 'motion/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { findPath, type TreeNode } from '../../content/tree'
import { spring } from '../../lib/motion'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { KnowledgeTree } from '../KnowledgeTree'
import { compactTreeWidth } from '../KnowledgeTree/layout'
import { LearningPanel } from '../LearningPanel/LearningPanel'
import './LearningWorkspace.css'

const PANEL_GAP = 16

/**
 * Owns navigation state: which topic is focused in the tree and whether its lesson panel is open.
 * When the panel is open the tree shrinks to a narrow navigation strip and the panel takes the rest.
 */
export function LearningWorkspace({ root }: { root: TreeNode }) {
  const [focusId, setFocusId] = useState(root.id)
  const [panelOpen, setPanelOpen] = useState(false)
  const trail = useMemo(() => findPath(root, focusId), [root, focusId])
  const parentId = trail.length > 1 ? trail[trail.length - 2].id : undefined
  // Below this width the panel is a drawer over the tree (see LearningPanel.css), so the tree keeps its width.
  const narrow = useMediaQuery('(max-width: 999px)')
  const docked = panelOpen && !narrow
  // A leaf has no subtopics column, so the tree shrinks further and the panel widens.
  const treeWidth = compactTreeWidth(!trail[trail.length - 1].children?.length)

  // Selecting a topic opens its lesson; selecting the topic whose lesson is already open closes it.
  const select = useCallback(
    (id: string) => {
      if (panelOpen && id === focusId) {
        setPanelOpen(false)
        return
      }
      setFocusId(id)
      setPanelOpen(true)
    },
    [panelOpen, focusId],
  )

  // Esc closes the panel first, then walks up the tree.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (panelOpen) setPanelOpen(false)
      else if (parentId) setFocusId(parentId)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panelOpen, parentId])

  return (
    <div className="learning-workspace">
      <motion.div className="tree-column" initial={false} animate={{ width: docked ? treeWidth : '100%' }} transition={spring}>
        <KnowledgeTree root={root} focusId={focusId} onSelect={select} compact={panelOpen} />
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
