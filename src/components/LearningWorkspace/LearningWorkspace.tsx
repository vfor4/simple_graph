import { motion } from 'motion/react'
import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type Ref } from 'react'
import { findPath, nextLesson, previousLesson, type TreeNode } from '../../content/tree'
import { parseHash, showLink, type DeepLink } from '../../lib/deepLink'
import { isPlainKey } from '../../lib/keyboard'
import { useLearned } from '../../lib/learned'
import { savePlace, type Place } from '../../lib/place'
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

/** Lets the app open a topic from outside the tree (the search palette). */
export interface WorkspaceHandle {
  /** Opens the topic's lesson (never closes it, unlike selecting it in the tree). */
  open: (id: string) => void
}

interface Props {
  ref?: Ref<WorkspaceHandle>
  root: TreeNode
  /** Where the learner was last time (already checked against the tree), or null. */
  initialPlace: Place | null
  /** The shared link the page was opened with (already checked against the tree), or null. */
  initialLink: DeepLink | null
  /** Only the lesson is shown. Only meaningful while a lesson is open; closing it leaves focus mode. */
  focusMode: boolean
  onFocusModeChange: (focusMode: boolean) => void
}

/**
 * Owns navigation state: which topic is focused in the tree and whether its lesson panel is open.
 * Panel closed: the tree is a whole-tree map. Panel open: the map collapses into the path to the focused
 * topic in a narrow navigation strip, and the panel takes the rest.
 */
export function LearningWorkspace({ ref, root, initialPlace, initialLink, focusMode, onFocusModeChange }: Props) {
  const [focusId, setFocusId] = useState(initialPlace?.topicId ?? root.id)
  const [panelOpen, setPanelOpen] = useState(initialPlace?.open ?? false)
  // Where a shared link points inside the lesson (section, item). It lasts until the learner goes elsewhere;
  // `seq` changes with each link followed, so a link into the open topic still shows its target.
  const [target, setTarget] = useState(() => (initialLink ? { link: initialLink, seq: 0 } : null))
  const linksFollowed = useRef(0)
  // The map never has a lesson beside it, so a lesson reopened from there comes back in the path view.
  const [view, setView] = useState(() => {
    const stored = storedView()
    return initialPlace?.open && stored === 'map' ? 'path' : stored
  })
  const closePanel = useCallback(() => {
    setPanelOpen(false)
    setTarget(null)
    onFocusModeChange(false)
  }, [onFocusModeChange])
  const changeView = useCallback((next: TreeView) => {
    setView(next)
    // The map is the overview: it has no lesson beside it.
    if (next === 'map') closePanel()
    try {
      localStorage.setItem(VIEW_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit.
    }
  }, [closePanel])
  const trail = useMemo(() => findPath(root, focusId), [root, focusId])
  // Below this width the panel is a drawer over the tree (see LearningPanel.css), so the tree keeps its width.
  const narrow = useMediaQuery('(max-width: 999px)')
  const docked = panelOpen && !narrow
  const focused = focusMode && panelOpen
  const learned = useLearned()

  // Remember the place so a reload (or the next visit) reopens the same lesson, in focus mode if it was on.
  useEffect(() => {
    savePlace({ topicId: focusId, open: panelOpen, focus: focused })
  }, [focusId, panelOpen, focused])
  // The address bar names the open topic (the lesson adds its section), so it can be copied and shared.
  // A closed panel leaves no hash. The lesson sets its own link first on arrival: keep it if it is for this topic.
  useEffect(() => {
    if (!panelOpen) showLink(null)
    else if (parseHash(location.hash)?.topicId !== focusId) showLink({ topicId: focusId })
  }, [focusId, panelOpen])
  // A leaf has no subtopics column, so the tree shrinks further and the panel widens.
  // In list view the outline becomes a fixed-width sidebar.
  const treeWidth = view === 'outline' ? OUTLINE_SIDEBAR_WIDTH : compactTreeWidth(!trail[trail.length - 1].children?.length)

  const open = useCallback(
    (id: string) => {
      setTarget(null)
      setFocusId(id)
      setPanelOpen(true)
      // Opening a topic from the map collapses it into that topic's path.
      if (view === 'map') setView('path')
    },
    [view],
  )
  useImperativeHandle(ref, () => ({ open }), [open])

  // A link pasted into the address bar (or followed) while the app is open.
  useEffect(() => {
    const onHashChange = () => {
      const link = parseHash(location.hash)
      if (!link) return
      open(link.topicId)
      setTarget({ link, seq: ++linksFollowed.current })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [open])

  // Selecting a topic opens its lesson; selecting the topic whose lesson is already open closes it.
  const select = useCallback(
    (id: string) => {
      if (panelOpen && id === focusId) closePanel()
      else open(id)
    },
    [panelOpen, focusId, closePanel, open],
  )

  // Esc leaves focus mode, then closes the panel; the tree stays in its current view. F toggles focus mode.
  // In focus mode, ← and → open the previous and next topic, like the buttons in the panel footer.
  useEffect(() => {
    if (!panelOpen) return
    const onKey = (event: KeyboardEvent) => {
      const plain = isPlainKey(event)
      if (focusMode && plain && !event.shiftKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        const next = event.key === 'ArrowLeft' ? previousLesson(root, focusId) : nextLesson(root, focusId, learned)
        if (next) {
          event.preventDefault()
          setTarget(null)
          setFocusId(next.id)
        }
      } else if (event.key === 'Escape') {
        if (focusMode) onFocusModeChange(false)
        else closePanel()
      } else if (event.key.toLowerCase() === 'f' && plain) {
        event.preventDefault()
        onFocusModeChange(!focusMode)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panelOpen, focusMode, onFocusModeChange, closePanel, root, focusId, learned])

  return (
    <div className="learning-workspace">
      {/* In focus mode the tree folds away (docked) or stays under the full-width drawer; either way it is inert. */}
      <motion.div
        className={`tree-column${focused ? ' is-hidden' : ''}`}
        inert={focused}
        initial={false}
        animate={{ width: focused && !narrow ? 0 : docked ? treeWidth : '100%', opacity: focused ? 0 : 1 }}
        transition={spring}
      >
        <KnowledgeTree root={root} focusId={focusId} onSelect={select} compact={panelOpen}
          view={view}
          onViewChange={changeView}
        />
      </motion.div>
      <LearningPanel
        open={panelOpen}
        trail={trail}
        dockedLeft={narrow ? undefined : focused ? 0 : treeWidth + PANEL_GAP}
        focusMode={focused}
        onFocusModeChange={onFocusModeChange}
        onClose={closePanel}
        onNavigate={select}
        target={target?.link.topicId === focusId ? target : undefined}
      />
    </div>
  )
}
