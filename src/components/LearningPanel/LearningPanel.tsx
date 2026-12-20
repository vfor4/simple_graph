import { AnimatePresence, motion } from 'motion/react'
import type { TreeNode } from '../../content/tree'
import { useTopicText } from '../../content'
import { spring } from '../../lib/motion'
import { TopicDetails } from './TopicDetails'
import './LearningPanel.css'

interface Props {
  open: boolean
  trail: TreeNode[]
  /**
   * Left edge in px when docked beside the tree. The panel is laid out at its final size immediately and only
   * slides/fades in, so its text never reflows while the tree shrinks. Undefined = drawer mode (narrow screens).
   */
  dockedLeft?: number
  /** Only the lesson is shown: as a drawer it covers the whole screen. */
  focusMode: boolean
  onFocusModeChange: (focusMode: boolean) => void
  onClose: () => void
  onNavigate: (id: string) => void
}

export function LearningPanel({ open, trail, dockedLeft, focusMode, onFocusModeChange, onClose, onNavigate }: Props) {
  const topic = useTopicText()
  const current = trail[trail.length - 1]
  const geometry = dockedLeft === undefined ? {} : { left: dockedLeft }
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          key="learning-panel"
          className={`learning-panel${focusMode ? ' is-focus' : ''}`}
          aria-label={topic.title(current.id)}
          initial={{ opacity: 0, x: 48, ...geometry }}
          animate={{ opacity: 1, x: 0, ...geometry }}
          exit={{ opacity: 0, x: 48 }}
          transition={{ ...spring, opacity: { duration: 0.22 } }}
        >
          <div className="learning-panel-card">
            <AnimatePresence mode="wait" initial={false}>
              {/* Keyed by topic: switching topics cross-fades, scrolls to top and resets sections. */}
              <motion.div
                key={current.id}
                className="panel-scroll"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <TopicDetails
                  trail={trail}
                  focusMode={focusMode}
                  onFocusModeChange={onFocusModeChange}
                  onClose={onClose}
                  onNavigate={onNavigate}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

