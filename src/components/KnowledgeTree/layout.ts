import { findPath, type TreeNode } from '../../content/tree'

/** path = ancestors shrunk into the stack, focus = main node, child = its subtopics, map = a node in the whole-tree map */
export type Role = 'path' | 'focus' | 'child' | 'map'
interface Box { width: number; height: number }

export interface PlacedNode extends Box {
  node: TreeNode
  role: Role
  parentId?: string
  x: number
  y: number
  /** Index of the top-level topic this node belongs to (-1 for the root); drives the branch color. */
  branch: number
  /** Map only: number of subtopics hidden because this node is collapsed. */
  hidden: number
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
  size: { path: { width: 220, height: 40 }, focus: { width: 292, height: 150 }, child: { width: 224, height: 64 }, map: { width: 0, height: 0 } },
  gap: { path: 10, focus: 0, child: 14, map: 0 },
  pad: 48,
  pathToFocus: 16,
  columnGap: 110,
}

/** Used while the learning panel is open: the tree shrinks to a narrow navigation strip. */
const COMPACT: Metrics = {
  size: { path: { width: 196, height: 40 }, focus: { width: 232, height: 96 }, child: { width: 196, height: 58 }, map: { width: 0, height: 0 } },
  gap: { path: 8, focus: 0, child: 10, map: 0 },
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

/** Width of the tree column in list view while a lesson is open (the list becomes a sidebar). */
export const OUTLINE_SIDEBAR_WIDTH = 360

/** Number of `.branch-<n>` color classes in NodeCard.css / TopicOutline.css; top-level topics cycle through them. */
const BRANCH_COLORS = 5
export const branchColor = (index: number) => index % BRANCH_COLORS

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
    map: 0,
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

  const branch = trail[1] ? branchColor((root.children ?? []).indexOf(trail[1])) : -1
  const place = (node: TreeNode, role: Role, y: number, parentId?: string, nodeBranch = branch): PlacedNode => ({
    node, role, parentId, x: columnX[role], y, ...m.size[role], branch: node === root ? -1 : nodeBranch, hidden: 0,
  })

  const nodes = [
    ...ancestors.map((node, i) => place(node, 'path', pathTop + i * (m.size.path.height + m.gap.path), ancestors[i - 1]?.id)),
    place(focus, 'focus', focusY, ancestors[ancestors.length - 1]?.id),
    ...children.map((node, i) => place(node, 'child', childTop + i * (m.size.child.height + m.gap.child), focus.id, focus === root ? branchColor(i) : branch)),
  ]
  return { nodes, focus, width, height, labelY: m.pad / 2, columnX }
}

const MAP = { width: 208, height: 46, rowGap: 10, columnGap: 64, pad: 40, toggle: 34 }

/** Expanded by default in the map: the root and the top-level topics, so two levels show. */
export const defaultExpanded = (root: TreeNode) => new Set([root.id, ...(root.children ?? []).map((node) => node.id)])

/**
 * Whole-tree mind map, growing left to right: one column per depth, leaves stacked top to bottom,
 * each parent centered on its visible children. Collapsed nodes report their hidden subtopic count.
 */
export function layoutMap(root: TreeNode, expanded: ReadonlySet<string>) {
  const nodes: PlacedNode[] = []
  let cursor = MAP.pad
  let maxDepth = 0

  const visit = (node: TreeNode, depth: number, branch: number, parentId?: string): number => {
    const all = node.children ?? []
    const shown = expanded.has(node.id) ? all : []
    maxDepth = Math.max(maxDepth, depth)
    const placed: PlacedNode = {
      node, role: 'map', parentId, branch, hidden: shown.length ? 0 : all.length,
      x: MAP.pad + depth * (MAP.width + MAP.columnGap), y: 0, width: MAP.width, height: MAP.height,
    }
    nodes.push(placed)
    if (shown.length) {
      const centers = shown.map((child, i) => visit(child, depth + 1, depth === 0 ? branchColor(i) : branch, node.id))
      placed.y = (centers[0] + centers[centers.length - 1]) / 2 - MAP.height / 2
    } else {
      placed.y = cursor
      cursor += MAP.height + MAP.rowGap
    }
    return placed.y + MAP.height / 2
  }
  visit(root, 0, -1)

  const natural = cursor - MAP.rowGap + MAP.pad
  const height = Math.max(MIN_HEIGHT, natural)
  const shift = (height - natural) / 2
  for (const item of nodes) item.y += shift
  const width = MAP.pad * 2 + (maxDepth + 1) * MAP.width + maxDepth * MAP.columnGap + MAP.toggle
  return { nodes, width, height }
}
