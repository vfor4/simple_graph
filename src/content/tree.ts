import { tree } from 'virtual:knowledge-content'
import type { TreeNode } from './types'

export type { TreeNode }

export const knowledgeTree: TreeNode = tree

/** Nodes from root down to (and including) the node with `id`, or [root] if not found. */
export function findPath(root: TreeNode, id: string): TreeNode[] {
  const walk = (node: TreeNode): TreeNode[] | null => {
    if (node.id === id) return [node]
    for (const child of node.children ?? []) {
      const found = walk(child)
      if (found) return [node, ...found]
    }
    return null
  }
  return walk(root) ?? [root]
}

const orderCache = new WeakMap<TreeNode, TreeNode[]>()

/** Every node of the tree in reading order (depth-first: a topic, then its subtopics). */
function readingOrder(root: TreeNode): TreeNode[] {
  let order = orderCache.get(root)
  if (!order) {
    order = []
    const walk = (node: TreeNode) => {
      order!.push(node)
      node.children?.forEach(walk)
    }
    walk(root)
    orderCache.set(root, order)
  }
  return order
}

const isLeaf = (node: TreeNode) => !node.children?.length

const leafCache = new WeakMap<TreeNode, string[]>()

/** Ids of the leaf topics under `node` (the lessons that can be marked as learned). */
export function leafIds(node: TreeNode): string[] {
  let ids = leafCache.get(node)
  if (!ids) {
    ids = readingOrder(node).filter(isLeaf).map((leaf) => leaf.id)
    leafCache.set(node, ids)
  }
  return ids
}

/** The lesson just before `id` in reading order (for a parent: the last lesson before its subtree). */
export function previousLesson(root: TreeNode, id: string): TreeNode | undefined {
  const order = readingOrder(root)
  const index = order.findIndex((node) => node.id === id)
  return order.slice(0, Math.max(index, 0)).filter(isLeaf).at(-1)
}

/**
 * The lesson to study after `id`: the first unlearned leaf after it in reading order (wrapping around to the
 * start), or simply the next leaf once everything is learned. Undefined at the very end of a learned tree.
 */
export function nextLesson(root: TreeNode, id: string, learned: ReadonlySet<string>): TreeNode | undefined {
  const order = readingOrder(root)
  const index = order.findIndex((node) => node.id === id)
  const after = order.slice(index + 1).filter(isLeaf)
  const before = order.slice(0, Math.max(index, 0)).filter(isLeaf)
  return [...after, ...before].find((node) => !learned.has(node.id)) ?? after[0]
}
