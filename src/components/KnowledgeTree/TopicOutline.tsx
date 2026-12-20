import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { TreeNode } from '../../content/tree'
import { useTopicText } from '../../content'
import { TopicIcon } from '../TopicIcon/TopicIcon'
import { branchColor } from './layout'
import { useTopicProgress } from './useTopicProgress'
import './TopicOutline.css'

interface Props {
  root: TreeNode
  expanded: ReadonlySet<string>
  onToggle: (id: string) => void
  onSelect: (id: string) => void
  /** The topic that was open last; highlighted so returning from a lesson keeps your place. */
  currentId: string
}

const reveal = { duration: 0.22, ease: 'easeOut' } as const

/**
 * Phone view of the tree: a vertical outline instead of the map. The title opens the lesson,
 * the chevron opens or closes the branch. Shares the map's `expanded` state.
 */
export function TopicOutline({ root, expanded, onToggle, onSelect, currentId }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const progressOf = useTopicProgress()

  const row = (node: TreeNode, branch: number) => {
    const count = node.children?.length ?? 0
    const open = node === root || expanded.has(node.id)
    const title = topic.title(node.id)
    const progress = progressOf(node)
    return (
      <li key={node.id} className={`outline-item branch-${branch}`}>
        <div className={`outline-row${node.id === currentId && node !== root ? ' is-current' : ''}${progress.learned && node !== root ? ' is-learned' : ''}`}>
          <button
            type="button"
            className="outline-open"
            onClick={() => onSelect(node.id)}
            aria-current={node.id === currentId ? 'true' : undefined}
          >
            <TopicIcon id={node.id} />
            <span className="outline-text">
              <span className="outline-title">{title}</span>
              <span className="outline-meta">{progress.meta}</span>
            </span>
            {progress.learned && node !== root && <span className="learned-badge" aria-hidden="true">✓</span>}
          </button>
          {count > 0 && node !== root && (
            <button
              type="button"
              className={`outline-toggle${open ? ' is-open' : ''}`}
              onClick={() => onToggle(node.id)}
              aria-expanded={open}
              aria-label={open ? t('tree.collapse', { topic: title }) : t('tree.expand', { count, topic: title })}
            >
              <span className="outline-chevron" aria-hidden="true" />
            </button>
          )}
        </div>
        <AnimatePresence initial={false}>
          {count > 0 && open && (
            <motion.ul
              className="outline-children"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reveal}
            >
              {node.children!.map((child, i) => row(child, node === root ? branchColor(i) : branch))}
            </motion.ul>
          )}
        </AnimatePresence>
      </li>
    )
  }

  return <ul className="topic-outline">{row(root, -1)}</ul>
}
