import { useTranslation } from 'react-i18next'
import { leafIds, type TreeNode } from '../../content/tree'
import { useLearned } from '../../lib/learned'

/**
 * Progress of a topic for its card: a leaf is learned once marked; a parent is learned once all its leaves are,
 * and its meta line counts how many of them are done.
 */
export function useTopicProgress() {
  const { t } = useTranslation()
  const learned = useLearned()
  return (node: TreeNode) => {
    const count = node.children?.length ?? 0
    if (!count) {
      const done = learned.has(node.id)
      return { learned: done, meta: done ? t('tree.learned') : t('tree.leaf') }
    }
    const leaves = leafIds(node)
    const done = leaves.filter((id) => learned.has(id)).length
    const subtopics = t('tree.subtopics', { count })
    return {
      learned: done === leaves.length,
      meta: done ? t('tree.progress', { subtopics, done, total: leaves.length }) : subtopics,
    }
  }
}
