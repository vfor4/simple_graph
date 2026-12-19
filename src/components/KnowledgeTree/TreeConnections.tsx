import { AnimatePresence, motion } from 'motion/react'
import type { PlacedNode } from './layout'
import { spring } from '../../lib/motion'
import './TreeConnections.css'

interface Props { nodes: PlacedNode[]; width: number; height: number; trail: ReadonlySet<string> }

/** Every edge is a single cubic curve so motion can morph one into another when a node changes role. */
function edgePath(parent: PlacedNode, child: PlacedNode) {
  if (parent.role === 'path') {
    // Vertical rail down the left column: pill → pill → focus card, through the pill icon centers.
    const x = parent.x + 20, y1 = parent.y + parent.height, y2 = child.y
    return `M ${x} ${y1} C ${x} ${y1 + 4}, ${x} ${y2 - 4}, ${x} ${y2}`
  }
  const x1 = parent.x + parent.width, y1 = parent.y + parent.height / 2
  const x2 = child.x, y2 = child.y + child.height / 2
  const bend = Math.max(32, (x2 - x1) * 0.5)
  return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`
}

export function TreeConnections({ nodes, width, height, trail }: Props) {
  const byId = new Map(nodes.map((item) => [item.node.id, item]))
  const edges = nodes.flatMap((child) => {
    const parent = child.parentId ? byId.get(child.parentId) : undefined
    if (!parent) return []
    const classes = [`branch-${child.branch}`, parent.role === 'path' && 'rail', trail.has(child.node.id) && 'is-trail']
    return [{ id: child.node.id, d: edgePath(parent, child), className: classes.filter(Boolean).join(' ') }]
  })
  return (
    <svg className="tree-connections" width={width} height={height} aria-hidden="true">
      <AnimatePresence>
        {edges.map((edge) => (
          <motion.path
            key={edge.id}
            className={edge.className}
            initial={{ pathLength: 0, opacity: 0, d: edge.d }}
            animate={{ pathLength: 1, opacity: 1, d: edge.d }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ ...spring, pathLength: { duration: 0.4, ease: 'easeOut' }, opacity: { duration: 0.2 } }}
          />
        ))}
      </AnimatePresence>
    </svg>
  )
}
