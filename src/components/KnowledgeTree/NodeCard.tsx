import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useTopicText } from '../../i18n/useTopicText'
import { spring } from '../../lib/motion'
import { TopicIcon } from '../TopicIcon/TopicIcon'
import type { PlacedNode } from './layout'
import './NodeCard.css'

interface Props { item: PlacedNode; onSelect: (id: string) => void; panelOpen: boolean }

export function NodeCard({ item, onSelect, panelOpen }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const { node, role, x, y, width, height } = item
  const count = node.children?.length ?? 0
  return (
    <motion.button
      type="button"
      className={`topic-card role-${role}`}
      // Geometry comes from the layout and is applied by motion, never by a style prop.
      // Width/height animate for real (not scaled), so text never stretches while a card changes role.
      initial={{ opacity: 0, scale: 0.94, x: x - 28, y, width, height }}
      animate={{ opacity: 1, scale: 1, x, y, width, height }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
      transition={spring}
      onClick={() => onSelect(node.id)}
      aria-current={role === 'focus' ? 'true' : undefined}
      // The focus card toggles its lesson panel.
      aria-expanded={role === 'focus' ? panelOpen : undefined}
      title={role === 'path' ? t('tree.backTo', { topic: topic.title(node.id) }) : role === 'focus' && panelOpen ? t('panel.close') : undefined}
    >
      <TopicIcon id={node.id} />
      <span className="topic-text">
        <span className="topic-title">{topic.title(node.id)}</span>
        <span className="topic-meta">{count ? t('tree.subtopics', { count }) : t('tree.leaf')}</span>
        <span className="topic-desc">{topic.description(node.id)}</span>
      </span>
      {role === 'child' && count > 0 && <span className="topic-chevron" aria-hidden="true" />}
    </motion.button>
  )
}
