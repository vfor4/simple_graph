import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTopicText } from '../../content'
import { spring } from '../../lib/motion'
import { TopicIcon } from '../TopicIcon/TopicIcon'
import type { PlacedNode } from './layout'
import { useTopicProgress } from './useTopicProgress'
import './NodeCard.css'

interface Props {
  item: PlacedNode
  onSelect: (id: string) => void
  onHover: (id: string | null) => void
  panelOpen: boolean
  /** Map only: the topic that was open last. */
  current: boolean
  /** Map only: on the hovered node's trail back to the root. */
  onTrail: boolean
}

export function NodeCard({ item, onSelect, onHover, panelOpen, current, onTrail }: Props) {
  const { t } = useTranslation()
  const topic = useTopicText()
  const progress = useTopicProgress()(item.node)
  const { node, role, branch, x, y, width, height } = item
  const count = node.children?.length ?? 0
  const titleRef = useRef<HTMLSpanElement>(null)
  // Long titles are cut off with an ellipsis; only then does hovering show the full title as a tooltip.
  const [truncated, setTruncated] = useState(false)
  const enter = () => {
    onHover(node.id)
    const el = titleRef.current
    setTruncated(!!el && el.scrollWidth > el.clientWidth)
  }
  const tooltip =
    role === 'path' ? t('tree.backTo', { topic: topic.title(node.id) })
    : role === 'focus' && panelOpen ? t('panel.close')
    : truncated ? topic.title(node.id)
    : undefined
  return (
    <motion.button
      type="button"
      className={`topic-card role-${role} branch-${branch}${current ? ' is-current' : ''}${onTrail ? ' is-trail' : ''}${progress.learned ? ' is-learned' : ''}`}
      // Geometry comes from the layout and is applied by motion, never by a style prop.
      // Width/height animate for real (not scaled), so text never stretches while a card changes role.
      initial={{ opacity: 0, scale: 0.94, x: x - 28, y, width, height }}
      animate={{ opacity: 1, scale: 1, x, y, width, height }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
      transition={spring}
      onClick={() => onSelect(node.id)}
      onPointerEnter={enter}
      onPointerLeave={() => onHover(null)}
      onFocus={enter}
      onBlur={() => onHover(null)}
      aria-current={role === 'focus' ? 'true' : undefined}
      // The focus card toggles its lesson panel.
      aria-expanded={role === 'focus' ? panelOpen : undefined}
      title={tooltip}
    >
      <TopicIcon id={node.id} />
      <span className="topic-text">
        <span ref={titleRef} className="topic-title">{topic.title(node.id)}</span>
        <span className="topic-meta">{progress.meta}</span>
        <span className="topic-desc">{topic.description(node.id)}</span>
      </span>
      {progress.learned && <span className="learned-badge" aria-hidden="true">✓</span>}
      {role === 'child' && count > 0 && <span className="topic-chevron" aria-hidden="true" />}
    </motion.button>
  )
}
