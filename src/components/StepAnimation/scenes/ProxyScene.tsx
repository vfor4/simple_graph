import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { SceneProps } from '.'
import { Arrow, swap, type Tone } from './sceneKit'
import './ProxyScene.css'

type Part = 'caller' | 'advice' | 'place' | 'audit'
type ArrowId = 'call' | 'forward' | 'self' | 'viaProxy'
type Output = 'place' | 'skipped' | 'audit'

interface Frame { active: Part[]; arrows: ArrowId[]; output: Output[]; auditTone?: Tone }

// Steps follow the captions in src/content/animations/proxy.ts.
const FRAMES: Frame[] = [
  { active: [], arrows: [], output: [] },
  { active: ['caller', 'advice'], arrows: ['call'], output: ['place'] },
  { active: ['place'], arrows: ['call', 'forward'], output: ['place'] },
  { active: ['place', 'audit'], arrows: ['call', 'forward', 'self'], output: ['place', 'skipped'], auditTone: 'bad' },
  { active: ['place', 'audit', 'advice'], arrows: ['call', 'forward', 'viaProxy'], output: ['place', 'audit'], auditTone: 'ok' },
]

// SVG units (viewBox 420 × 236).
const CALLER = { x: 12, y: 40, w: 72, h: 44 }
const PROXY = { x: 100, y: 12, w: 308, h: 138 }
const ADVICE = { x: 112, y: 38, w: 84, h: 100 }
const TARGET = { x: 210, y: 38, w: 186, h: 100 }
const ROW_X = 222
const ROW_W = 140
const ROW_H = 28
const PLACE_Y = 64
const AUDIT_Y = 102
const OUTPUT = { x: 12, y: 162, w: 396, h: 64 }

const ARROWS: Record<ArrowId, { from: readonly [number, number]; to: readonly [number, number]; controls?: readonly [readonly [number, number], readonly [number, number]]; tone: Tone; dashed?: boolean }> = {
  call: { from: [CALLER.x + CALLER.w + 1, 62], to: [ADVICE.x - 2, 62], tone: 'accent' },
  forward: { from: [ADVICE.x + ADVICE.w + 1, PLACE_Y + ROW_H / 2], to: [ROW_X - 2, PLACE_Y + ROW_H / 2], tone: 'accent' },
  // this.audit(): stays inside the target and never reaches the advice.
  self: {
    from: [ROW_X + ROW_W + 1, PLACE_Y + ROW_H / 2], to: [ROW_X + ROW_W + 2, AUDIT_Y + ROW_H / 2],
    controls: [[ROW_X + ROW_W + 26, PLACE_Y + ROW_H / 2], [ROW_X + ROW_W + 26, AUDIT_Y + ROW_H / 2]], tone: 'bad', dashed: true,
  },
  // self.audit(): goes back out through the advice.
  viaProxy: {
    from: [ROW_X - 1, PLACE_Y + ROW_H - 6], to: [ROW_X - 2, AUDIT_Y + ROW_H / 2],
    controls: [[ADVICE.x + 36, PLACE_Y + ROW_H - 6], [ADVICE.x + 36, AUDIT_Y + ROW_H / 2]], tone: 'ok',
  },
}

export function ProxyScene({ step }: SceneProps) {
  const { t } = useTranslation()
  const frame = FRAMES[step] ?? FRAMES[0]
  const isActive = (part: Part) => frame.active.includes(part)
  const methodTone = (part: 'place' | 'audit') => (part === 'audit' && frame.auditTone) || (isActive(part) ? 'accent' : 'neutral')

  return (
    <svg className="kit-scene" viewBox="0 0 420 236" role="img" aria-label={t('scenes.proxy.label')}>
      <rect className={`kit-box${isActive('caller') ? ' tone-accent' : ''}`} x={CALLER.x} y={CALLER.y} width={CALLER.w} height={CALLER.h} rx={10} />
      <text className="kit-name kit-middle" x={CALLER.x + CALLER.w / 2} y={CALLER.y + CALLER.h / 2}>{t('scenes.proxy.caller')}</text>

      <rect className="px-proxy" x={PROXY.x} y={PROXY.y} width={PROXY.w} height={PROXY.h} rx={14} />
      <text className="kit-label px-proxy-label" x={PROXY.x + 12} y={PROXY.y + 13}>{t('scenes.proxy.proxy')}</text>

      <rect className={`kit-box px-advice${isActive('advice') ? ' tone-accent' : ''}`} x={ADVICE.x} y={ADVICE.y} width={ADVICE.w} height={ADVICE.h} rx={10} />
      <text className="kit-mono kit-middle px-annotation" x={ADVICE.x + ADVICE.w / 2} y={ADVICE.y + 42}>@Timed</text>
      <text className="kit-label kit-middle" x={ADVICE.x + ADVICE.w / 2} y={ADVICE.y + 60}>{t('scenes.proxy.advice')}</text>

      <rect className="kit-box" x={TARGET.x} y={TARGET.y} width={TARGET.w} height={TARGET.h} rx={10} />
      <text className="kit-mono px-type" x={ROW_X} y={TARGET.y + 13}>OrderService</text>
      {(['place', 'audit'] as const).map((part) => {
        const y = part === 'place' ? PLACE_Y : AUDIT_Y
        const tone = methodTone(part)
        return (
          <g key={part}>
            <rect className={`kit-box tone-${tone}`} x={ROW_X} y={y} width={ROW_W} height={ROW_H} rx={7} />
            <text className={`kit-mono kit-middle kit-text tone-${tone}`} x={ROW_X + ROW_W / 2} y={y + ROW_H / 2}>{`${part}(order)`}</text>
          </g>
        )
      })}

      {frame.arrows.map((id) => <Arrow key={id} {...ARROWS[id]} axis="h" />)}

      <rect className="kit-box tone-muted" x={OUTPUT.x} y={OUTPUT.y} width={OUTPUT.w} height={OUTPUT.h} rx={10} />
      <text className="kit-label" x={OUTPUT.x + 12} y={OUTPUT.y + 14}>{t('scenes.proxy.output')}</text>
      <AnimatePresence initial={false}>
        {frame.output.map((line, index) => (
          <motion.text
            key={line}
            className={`kit-mono kit-text${line === 'skipped' ? ' tone-bad' : line === 'audit' ? ' tone-ok' : ''}`}
            x={OUTPUT.x + 12}
            y={OUTPUT.y + 32 + index * 17}
            {...swap}
          >
            {line === 'skipped' ? t('scenes.proxy.noAdvice', { method: 'audit' }) : `[around] ${line}`}
          </motion.text>
        ))}
      </AnimatePresence>
    </svg>
  )
}
