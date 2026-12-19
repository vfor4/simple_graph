import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { findPath, type TreeNode } from '../../content/tree'
import { useTopicText } from '../../content'
import { spring } from '../../lib/motion'
import { useMediaQuery } from '../../lib/useMediaQuery'
import { defaultExpanded, layoutFocus, layoutMap, type Role } from './layout'
import { NodeCard } from './NodeCard'
import { TreeConnections } from './TreeConnections'
import { TopicOutline } from './TopicOutline'
import './KnowledgeTree.css'

const COLUMNS: { role: Role; label: 'current' | 'children' }[] = [
  { role: 'focus', label: 'current' },
  { role: 'child', label: 'children' },
]

interface Props {
  root: TreeNode
  focusId: string
  onSelect: (id: string) => void
  /** The learning panel is open: the tree is a narrow strip beside it. */
  compact?: boolean
  /** List (outline, the default), map, or path. Phones always get the list. */
  view: TreeView
  onViewChange: (view: TreeView) => void
}

export type TreeView = 'outline' | 'map' | 'path'
const VIEWS: TreeView[] = ['outline', 'map', 'path']
const VIEW_ICONS: Record<TreeView, string> = { outline: '☰', map: '⋔', path: '↳' }

/**
 * Three views, picked with the switch in the corner.
 * List: `TopicOutline`, an indented outline (full width, or a sidebar while a lesson is open).
 * Map: the whole tree as a left-to-right mind map that can be panned and expanded.
 * Path: the trail to the focused topic plus its subtopics (narrow while a lesson is open).
 * Map and path cards keep their identity, so switching morphs one into the other.
 * Phones (≤700px) always get the list: the graph doesn't fit and the lesson covers the screen there.
 */
export function KnowledgeTree({ root, focusId, onSelect, compact = false, view, onViewChange }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const [hoverId, setHoverId] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const phone = useMediaQuery('(max-width: 700px)')
  const mode: TreeView = phone ? 'outline' : view
  const outline = mode === 'outline'
  const pathMode = mode === 'path'
  // The list opens showing only the top-level topics; the map also opens their first level.
  const [expanded, setExpanded] = useState(() => (outline ? new Set([root.id]) : defaultExpanded(root)))

  // In the map and the list, open the branches leading to the focused topic so it stays visible.
  useEffect(() => {
    if (pathMode) return
    setHoverId(null)
    const ancestors = findPath(root, focusId).slice(0, -1)
    setExpanded((prev) => (ancestors.every((node) => prev.has(node.id)) ? prev : new Set([...prev, ...ancestors.map((node) => node.id)])))
  }, [pathMode, root, focusId])

  const focusLayout = useMemo(() => layoutFocus(root, focusId, compact), [root, focusId, compact])
  const mapLayout = useMemo(() => layoutMap(root, expanded), [root, expanded])
  const { nodes, width, height } = pathMode ? focusLayout : mapLayout
  const isLeaf = !focusLayout.focus.children?.length

  // Hovering a map node lights up its trail back to the root.
  const trail = useMemo(
    () => new Set(mode === 'map' && hoverId ? findPath(root, hoverId).map((node) => node.id) : []),
    [mode, hoverId, root],
  )

  // On entering the map or the list (or closing a lesson there), bring the focused topic into view.
  useEffect(() => {
    if (pathMode || focusId === root.id) return
    const el = scrollRef.current
    const item = mapLayout.nodes.find((n) => n.node.id === focusId)
    if (!el || !item) return
    const timer = window.setTimeout(() => {
      if (outline) el.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      else el.scrollTo({ left: item.x - el.clientWidth / 3, top: item.y - el.clientHeight / 2, behavior: 'smooth' })
    }, 350)
    return () => window.clearTimeout(timer)
    // Only on mode or panel changes, not on every expand.
  }, [mode, compact])

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  // Drag the empty background to pan the map.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current
    if (mode !== 'map' || !el || event.button !== 0 || (event.target as HTMLElement).closest('button')) return
    drag.current = { x: event.clientX, y: event.clientY, left: el.scrollLeft, top: el.scrollTop }
    el.setPointerCapture(event.pointerId)
    el.classList.add('is-dragging')
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current
    if (!drag.current || !el) return
    el.scrollLeft = drag.current.left - (event.clientX - drag.current.x)
    el.scrollTop = drag.current.top - (event.clientY - drag.current.y)
  }
  const endDrag = () => {
    drag.current = null
    scrollRef.current?.classList.remove('is-dragging')
  }

  return (
    <section
      className={`tree-shell is-${mode}${compact ? ' is-compact' : ''}`}
      aria-label={t('tree.ariaLabel', { topic: topic.title(root.id) })}
    >
      <div
        ref={scrollRef}
        className="tree-scroll"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {outline ? (
          <TopicOutline root={root} expanded={expanded} onToggle={toggle} onSelect={onSelect} currentId={focusId} />
        ) : (
        <motion.div className="tree-canvas" initial={false} animate={{ width, height }} transition={spring}>
          {/* Column labels only exist in path mode; a leaf has no subtopics column. */}
          <AnimatePresence initial={false}>
            {pathMode &&
              COLUMNS.filter(({ role }) => !(isLeaf && role === 'child')).map(({ role, label }) => (
                <motion.span
                  key={role}
                  className="column-label"
                  initial={{ opacity: 0, x: focusLayout.columnX[role], y: focusLayout.labelY }}
                  animate={{ opacity: 1, x: focusLayout.columnX[role], y: focusLayout.labelY }}
                  exit={{ opacity: 0 }}
                  transition={spring}
                >
                  {t(`tree.columns.${label}`)}
                </motion.span>
              ))}
          </AnimatePresence>
          <TreeConnections nodes={nodes} width={width} height={height} trail={trail} />
          <AnimatePresence>
            {nodes.map((item) => (
              <NodeCard
                key={item.node.id}
                item={item}
                onSelect={onSelect}
                onHover={setHoverId}
                panelOpen={compact}
                current={!compact && item.node.id === focusId && focusId !== root.id}
                onTrail={trail.has(item.node.id)}
              />
            ))}
          </AnimatePresence>
          <AnimatePresence>
            {mode === 'map' &&
              nodes
                .filter((item) => item.role === 'map' && item.node !== root && item.node.children?.length)
                .map((item) => {
                  const label = item.hidden
                    ? t('tree.expand', { count: item.hidden, topic: topic.title(item.node.id) })
                    : t('tree.collapse', { topic: topic.title(item.node.id) })
                  const at = { x: item.x + item.width + 6, y: item.y + item.height / 2 - 11 }
                  return (
                    <motion.button
                      key={`toggle-${item.node.id}`}
                      type="button"
                      className={`map-toggle branch-${item.branch}${item.hidden ? ' is-collapsed' : ''}`}
                      initial={{ opacity: 0, ...at }}
                      animate={{ opacity: 1, ...at }}
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      transition={spring}
                      onClick={() => toggle(item.node.id)}
                      aria-expanded={!item.hidden}
                      aria-label={label}
                      title={label}
                    >
                      {item.hidden ? `+${item.hidden}` : '−'}
                    </motion.button>
                  )
                })}
          </AnimatePresence>
        </motion.div>
        )}
      </div>
      {mode === 'map' && (
        <div className="tree-hint">
          <span className="hint-dot" />
          {t('tree.hintFocus')} <span className="hint-divider">·</span> {t('tree.hintPan')}
        </div>
      )}
      {!phone && (
        <div className="view-switch" role="group" aria-label={t('tree.view.label')}>
          {VIEWS.map((option) => (
            <button
              key={option}
              type="button"
              className={option === view ? 'is-active' : undefined}
              aria-pressed={option === view}
              onClick={() => onViewChange(option)}
            >
              <span aria-hidden="true">{VIEW_ICONS[option]}</span>
              {t(`tree.view.${option}`)}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
