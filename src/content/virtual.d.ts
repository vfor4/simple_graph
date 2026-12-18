/** Built from the content/ folder by tools/content/vitePlugin.ts. */
declare module 'virtual:knowledge-content' {
  import type { Topic, TreeNode } from './types'
  export const tree: TreeNode
  export const topics: Record<string, Topic>
}
