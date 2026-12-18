/** `npm run check:content`: validates content/ without building. Exits 1 and lists every problem if it is invalid. */
import { realpathSync } from 'node:fs'
import { join } from 'node:path'
import { ContentError, loadContent, readLanguages, type ContentNode } from './loadContent.ts'

const root = realpathSync.native(process.cwd())
const languages = readLanguages(join(root, 'src', 'i18n', 'locales'))

try {
  const { tree, topics, verify } = loadContent(join(root, 'content'), languages)
  const withLesson = Object.values(topics).filter((topic) => Object.keys(topic.text[languages[0]] ?? {}).length > 2).length
  const print = (node: ContentNode, depth: number): string[] => [`${'  '.repeat(depth)}${node.id}`, ...(node.children ?? []).flatMap((child) => print(child, depth + 1))]
  console.log(print(tree, 1).join('\n'))
  if (verify.length) console.log(`\n${verify.length} statement(s) marked [verify: ...] still need checking:\n${verify.map((v) => `  - ${v}`).join('\n')}`)
  console.log(`\nContent OK: ${Object.keys(topics).length} topics, ${withLesson} with a lesson, languages: ${languages.join(', ')}`)
} catch (error) {
  if (!(error instanceof ContentError)) throw error
  console.error(error.message)
  process.exitCode = 1
}
