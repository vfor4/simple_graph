/** Structure only: every topic's title and description come from `topics.<id>` in the locale files. */
export interface TreeNode {
  id: string
  children?: TreeNode[]
}

export const knowledgeTree: TreeNode = {
  id: 'java',
  children: [
    { id: 'collections', children: [{ id: 'list' }, { id: 'set' }, { id: 'map' }] },
    { id: 'concurrency', children: [{ id: 'thread' }, { id: 'synchronized' }, { id: 'reentrant-lock' }, { id: 'executor-service' }] },
    { id: 'jvm', children: [{ id: 'heap' }, { id: 'stack' }, { id: 'garbage-collection' }] },
    { id: 'spring', children: [{ id: 'spring-boot' }, { id: 'spring-security' }, { id: 'spring-data-jpa' }] },
  ],
}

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
