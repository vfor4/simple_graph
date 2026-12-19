import { AnimatePresence, motion } from 'motion/react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { TreeNode } from '../../content/tree'
import { useTopicText } from '../../content'
import { spring } from '../../lib/motion'
import { layoutFocus, type Role } from './layout'
import { NodeCard } from './NodeCard'
import { TreeConnections } from './TreeConnections'
import './KnowledgeTree.css'

const COLUMNS: { role: Role; label: 'current' | 'children' }[] = [
  { role: 'focus', label: 'current' },
  { role: 'child', label: 'children' },
]

interface Props {
  root: TreeNode
  focusId: string
  onSelect: (id: string) => void
  /** Narrower layout used while the learning panel is open. */
  compact?: boolean
}

export function KnowledgeTree({ root, focusId, onSelect, compact = false }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const { nodes, focus, width, height, labelY, columnX } = useMemo(
    () => layoutFocus(root, focusId, compact),
    [root, focusId, compact],
  )
  const isLeaf = !focus.children?.length

  return (
    <section className={`tree-shell${compact ? ' is-compact' : ''}`} aria-label={t('tree.ariaLabel', { topic: topic.title(root.id) })}>
      <div className="tree-scroll">
        <motion.div className="tree-canvas" initial={false} animate={{ width, height }} transition={spring}>
          {/* A leaf has no subtopics column: its label unmounts so it doesn't widen the scroll area. */}
          <AnimatePresence initial={false}>
            {COLUMNS.filter(({ role }) => !(isLeaf && role === 'child')).map(({ role, label }) => (
              <motion.span
                key={role}
                className="column-label"
                initial={{ opacity: 0, x: columnX[role], y: labelY }}
                animate={{ opacity: 1, x: columnX[role], y: labelY }}
                exit={{ opacity: 0 }}
                transition={spring}
              >
                {t(`tree.columns.${label}`)}
              </motion.span>
            ))}
          </AnimatePresence>
          <TreeConnections nodes={nodes} width={width} height={height} />
          <AnimatePresence>
            {nodes.map((item) => <NodeCard key={item.node.id} item={item} onSelect={onSelect} panelOpen={compact} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <div className="tree-hint">
        <span className="hint-dot" />
        {t('tree.hintFocus')} <span className="hint-divider">·</span> {t('tree.hintBack')}
      </div>
    </section>
  )
}
