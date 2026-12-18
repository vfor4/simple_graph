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
