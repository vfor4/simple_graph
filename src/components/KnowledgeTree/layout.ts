import { findPath, type TreeNode } from '../../content/tree'

/** path = ancestors shrunk into the stack, focus = main node, child = its subtopics */
export type Role = 'path' | 'focus' | 'child'
interface Box { width: number; height: number }

export interface PlacedNode extends Box {
  node: TreeNode
  role: Role
  parentId?: string
  x: number
  y: number
}

interface Metrics {
  size: Record<Role, Box>
  gap: Record<Role, number>
  pad: number
  /** Vertical gap between the last path pill and the focus card. */
  pathToFocus: number
  /** Horizontal gap between the left column (path + focus) and the subtopics column. */
  columnGap: number
}

const REGULAR: Metrics = {
  size: { path: { width: 220, height: 40 }, focus: { width: 292, height: 150 }, child: { width: 224, height: 64 } },
  gap: { path: 10, focus: 0, child: 14 },
  pad: 48,
  pathToFocus: 16,
  columnGap: 110,
}

/** Used while the learning panel is open: the tree shrinks to a narrow navigation strip. */
const COMPACT: Metrics = {
  size: { path: { width: 196, height: 40 }, focus: { width: 232, height: 96 }, child: { width: 196, height: 58 } },
  gap: { path: 8, focus: 0, child: 10 },
  pad: 24,
  pathToFocus: 14,
  columnGap: 48,
}

/** A leaf has no subtopics column, so its canvas is only the left column wide. */
const canvasWidth = (m: Metrics, leaf = false) =>
  m.pad * 2 + m.size.focus.width + (leaf ? 0 : m.columnGap + m.size.child.width)

/**
 * Outer width of the tree shell in compact mode: canvas + 2px border + room for a thin vertical scrollbar.
 * When the focus is a leaf the tree keeps only its left column and the learning panel takes the freed space.
 */
export const compactTreeWidth = (leaf: boolean) => canvasWidth(COMPACT, leaf) + 2 + 8

const LABEL_SPACE = 34
const MIN_HEIGHT = 430

/**
 * Two columns. Left: the ancestors stacked as small path pills with the focus card directly under them,
 * so the trail always leads into the current node. Right: the focus node's subtopics.
 */
export function layoutFocus(root: TreeNode, focusId: string, compact = false) {
  const m = compact ? COMPACT : REGULAR
  const trail = findPath(root, focusId)
  const focus = trail[trail.length - 1]
  const ancestors = trail.slice(0, -1)
  const children = focus.children ?? []

  const columnX: Record<Role, number> = {
    path: m.pad,
    focus: m.pad,
    child: m.pad + m.size.focus.width + m.columnGap,
  }
  const stackHeight = (role: Role, count: number) => (count ? count * m.size[role].height + (count - 1) * m.gap[role] : 0)

  // The focus card and the subtopics share a horizontal center line; the path stack sits above the focus card.
  const pathBlock = ancestors.length ? stackHeight('path', ancestors.length) + m.pathToFocus : 0
  const above = Math.max(pathBlock + m.size.focus.height / 2, stackHeight('child', children.length) / 2)
  const below = Math.max(m.size.focus.height / 2, stackHeight('child', children.length) / 2)
  const natural = LABEL_SPACE + m.pad * 2 + above + below
  const height = Math.max(MIN_HEIGHT, natural)
  const centerY = LABEL_SPACE + m.pad + above + (height - natural) / 2
  const width = canvasWidth(m, !children.length)

  const focusY = centerY - m.size.focus.height / 2
  const pathTop = focusY - pathBlock
  const childTop = centerY - stackHeight('child', children.length) / 2

  const place = (node: TreeNode, role: Role, y: number, parentId?: string): PlacedNode => ({
    node, role, parentId, x: columnX[role], y, ...m.size[role],
  })

  const nodes = [
    ...ancestors.map((node, i) => place(node, 'path', pathTop + i * (m.size.path.height + m.gap.path), ancestors[i - 1]?.id)),
    place(focus, 'focus', focusY, ancestors[ancestors.length - 1]?.id),
    ...children.map((node, i) => place(node, 'child', childTop + i * (m.size.child.height + m.gap.child), focus.id)),
  ]
  return { nodes, focus, width, height, labelY: m.pad / 2, columnX }
}
