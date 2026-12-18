import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { SceneProps } from '.'
import './SynchronizedScene.css'

type Thread = 'a' | 'b'
interface Pose { left: string; top: number }

// One pose per step. x is a % of the stage width, y is px. Steps follow the captions in content/topics/synchronized.
const POSES: Record<Thread, Pose[]> = {
  a: [{ left: '22%', top: 72 }, { left: '50%', top: 114 }, { left: '50%', top: 114 }, { left: '85%', top: 80 }, { left: '85%', top: 80 }],
  b: [{ left: '13%', top: 152 }, { left: '13%', top: 152 }, { left: '22%', top: 152 }, { left: '22%', top: 152 }, { left: '50%', top: 114 }],
}
const OWNER: (Thread | null)[] = [null, 'a', 'a', null, 'b']
const ACTIVE: Thread[] = ['a', 'a', 'b', 'a', 'b']
const isBlocked = (thread: Thread, step: number) => thread === 'b' && (step === 2 || step === 3)

const spring = { type: 'spring', stiffness: 170, damping: 24 } as const

export function SynchronizedScene({ step }: SceneProps) {
  const { t } = useTranslation()
  const owner = OWNER[step]
  const name = (thread: Thread) => t(thread === 'a' ? 'scenes.synchronized.threadA' : 'scenes.synchronized.threadB')

  return (
    <div className="sync-scene">
      <span className="sync-zone sync-zone-entry">{t('scenes.synchronized.entry')}</span>
      <span className="sync-zone sync-zone-done">{t('scenes.synchronized.done')}</span>

      <motion.div className="sync-monitor" animate={{ borderColor: owner ? '#b9a6ff' : '#e4e0f3' }} transition={{ duration: 0.3 }}>
        <div className="sync-monitor-header">
          <svg className={`sync-lock${owner ? ' is-locked' : ''}`} viewBox="0 0 16 16" aria-hidden="true">
            <motion.path d="M5 7V5a3 3 0 0 1 6 0v2" initial={false} animate={{ y: owner ? 0 : -2.5 }} transition={spring} />
            <rect x="3.5" y="7" width="9" height="6.5" rx="1.6" />
          </svg>
          <span className="sync-monitor-name">{t('scenes.synchronized.monitor')}</span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={owner ?? 'free'}
            className={`sync-owner${owner ? ' is-held' : ''}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {owner ? t('scenes.synchronized.owner', { thread: name(owner) }) : t('scenes.synchronized.free')}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {(['a', 'b'] as const).map((thread) => {
        const blocked = isBlocked(thread, step)
        return (
          <motion.div key={thread} className="sync-thread-position" initial={false} animate={{ ...POSES[thread][step] }} transition={spring}>
            <motion.div
              className={`sync-thread thread-${thread}${ACTIVE[step] === thread ? ' is-active' : ''}${blocked ? ' is-blocked' : ''}`}
              // A short shake when B is first refused entry.
              animate={step === 2 && thread === 'b' ? { x: [0, -5, 5, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
            >
              <span className="sync-thread-name">{name(thread)}</span>
              <span className="sync-thread-state">{blocked ? 'BLOCKED' : 'RUNNABLE'}</span>
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}
