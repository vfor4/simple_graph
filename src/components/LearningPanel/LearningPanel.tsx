import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { TreeNode } from '../../content/tree'
import { useTopicText } from '../../content'
import type { DeepLink } from '../../lib/deepLink'
import { isPlainKey } from '../../lib/keyboard'
import { spring } from '../../lib/motion'
import { ShortcutHint } from '../ShortcutHint/ShortcutHint'
import { TopicDetails } from './TopicDetails'
import './LearningPanel.css'

/** Pixels scrolled by one press of ↑ or ↓ in focus mode. */
const SCROLL_STEP = 120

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
  /** A shared link into this topic's lesson; a new `seq` shows the lesson afresh at the link's place. */
  target?: { link: DeepLink; seq: number }
}

export function LearningPanel({ open, trail, dockedLeft, focusMode, onFocusModeChange, onClose, onNavigate, target }: Props) {
  const topic = useTopicText()
  const current = trail[trail.length - 1]
  const geometry = dockedLeft === undefined ? {} : { left: dockedLeft }
  const scrollRef = useRef<HTMLDivElement>(null)

  // Focus mode: ↑ and ↓ scroll the lesson wherever keyboard focus is (after pressing F it is usually on the page,
  // which has nothing to scroll). Holding the key scrolls continuously.
  useEffect(() => {
    if (!open || !focusMode) return
    const onKey = (event: KeyboardEvent) => {
      if ((event.key !== 'ArrowDown' && event.key !== 'ArrowUp') || event.shiftKey || !isPlainKey(event)) return
      const el = scrollRef.current
      if (!el) return
      event.preventDefault()
      el.scrollBy({ top: (event.key === 'ArrowDown' ? 1 : -1) * SCROLL_STEP, behavior: event.repeat ? 'auto' : 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, focusMode])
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
              {/* Keyed by topic (and followed link): switching cross-fades, scrolls to top and resets sections. */}
              <motion.div
                key={target ? `${current.id}#${target.seq}` : current.id}
                ref={scrollRef}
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
                  target={target?.link}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {focusMode && <ShortcutHint />}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

