import { AnimatePresence, motion } from 'motion/react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { TreeNode } from '../../data/tree'
import { useTopicText } from '../../i18n/useTopicText'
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
  const { nodes, focus, width, height, centerY, labelY, columnX, size } = useMemo(
    () => layoutFocus(root, focusId, compact),
    [root, focusId, compact],
  )
  const isLeaf = !focus.children?.length

  return (
    <section className={`tree-shell${compact ? ' is-compact' : ''}`} aria-label={t('tree.ariaLabel', { topic: topic.title(root.id) })}>
      <div className="tree-scroll">
        <motion.div className="tree-canvas" initial={false} animate={{ width, height }} transition={spring}>
          {COLUMNS.map(({ role, label }) => (
            <motion.span key={role} className="column-label" initial={false} animate={{ x: columnX[role], y: labelY }} transition={spring}>
              {t(`tree.columns.${label}`)}
            </motion.span>
          ))}
          <TreeConnections nodes={nodes} width={width} height={height} />
          <AnimatePresence>
            {nodes.map((item) => <NodeCard key={item.node.id} item={item} onSelect={onSelect} panelOpen={compact} />)}
            {isLeaf && (
              <motion.div
                key="leaf-note"
                className="leaf-note"
                initial={{ opacity: 0, x: columnX.child - 12, y: centerY - 22, width: size.child.width }}
                animate={{ opacity: 1, x: columnX.child, y: centerY - 22, width: size.child.width }}
                exit={{ opacity: 0 }}
                transition={spring}
              >
                {t('tree.leafNote')}
              </motion.div>
            )}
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
