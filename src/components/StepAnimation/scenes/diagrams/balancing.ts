import type { DBox, DToken } from '../DiagramScene'
import type { Tone } from '../sceneKit'

// Shared layout of the load balancing scenes (roundRobin.ts, leastConnections.ts).
// viewBox 420 × 220: the balancer on the left, servers A, B, C on the right.
// Traffic: r1 is a 10 s report, r2–r7 take 15 ms; one request arrives every 10 ms.

export const HEIGHT = 220
export const SERVERS = ['a', 'b', 'c'] as const
export type Server = (typeof SERVERS)[number]

const top: Record<Server, number> = { a: 12, b: 82, c: 152 }

export const BOXES: DBox[] = [
  { id: 'lb', x: 14, y: 82, w: 118, h: 56, label: 'scenes.loadBalancing.balancer' },
  ...SERVERS.map((s): DBox => ({ id: s, x: 268, y: top[s], w: 138, h: 56, title: `scenes.loadBalancing.server${s.toUpperCase()}` })),
]

/** A request on its way, just before the server's left edge. */
export const sent = (server: Server, text: string, tone: Tone = 'accent'): DToken => ({ id: 'request', at: [226, top[server] + 28], text, tone })
/** The next request, waiting at the balancer. */
export const incoming = (text: string): DToken => ({ id: 'request', at: [73, 62], text, tone: 'muted' })
export const route = (server: Server, tone: Tone = 'accent', dashed = false) => ({ from: 'lb.r', to: `${server}.l`, tone, dashed })
