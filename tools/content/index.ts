/**
 * `npm run content:index [-- <topic-id>]`: one line per topic, so content/ can be explored without opening files.
 * With a topic id, prints only that subtree. Exits 1 (and prints the problems) if content/ is invalid.
 *
 * Line format (indent = depth, folder path = ancestors' ids joined by "/"):
 *   <id>  "<en title>"  [<sections>]  code:<files>  verify:<n>
 * Sections: R reminder, E explanation, ex/pit/use = examples/pitfalls/useCases item counts, q<common>+<deep> questions.
 * "[-]" means no lesson content (title and description only).
 */
import { realpathSync } from 'node:fs'
import { join } from 'node:path'
import { ContentError, loadContent, readLanguages, type ContentNode, type ContentTopic } from './loadContent.ts'

const root = realpathSync.native(process.cwd())
const languages = readLanguages(join(root, 'src', 'i18n', 'locales'))
const main = languages.includes('en') ? 'en' : languages[0]
const only = process.argv[2]

const count = (value: unknown) => (Array.isArray(value) ? value.length : 0)

function sections(topic: ContentTopic): string {
  const t = topic.text[main] ?? {}
  const q = (t.questions ?? {}) as { common?: unknown; deep?: unknown }
  const parts = [
    t.reminder ? 'R' : '',
    t.explanation ? 'E' : '',
    count(t.examples) ? `ex${count(t.examples)}` : '',
    count(t.pitfalls) ? `pit${count(t.pitfalls)}` : '',
    count(t.useCases) ? `use${count(t.useCases)}` : '',
    count(q.common) || count(q.deep) ? `q${count(q.common)}+${count(q.deep)}` : '',
  ].filter(Boolean)
  return `[${parts.join(' ') || '-'}]`
}

try {
  const { tree, topics, verify } = loadContent(join(root, 'content'), languages)
  const lines: string[] = []

  const walk = (node: ContentNode, path: string, depth: number, printing: boolean) => {
    const show = printing || node.id === only
    if (show) {
      const topic = topics[node.id]
      const title = String(topic.text[main]?.title ?? '')
      const code = Object.keys(topic.code)
      const marks = verify.filter((v) => v.startsWith(`${path}/${main}.yaml:`) || languages.some((l) => v.startsWith(`${path}/${l}.yaml:`))).length
      lines.push(
        [`${'  '.repeat(depth)}${node.id}`, `"${title}"`, sections(topic), code.length ? `code:${code.join(',')}` : '', marks ? `verify:${marks}` : '']
          .filter(Boolean)
          .join('  '),
      )
    }
    for (const child of node.children ?? []) walk(child, `${path}/${child.id}`, show ? depth + 1 : depth, show)
  }

  walk(tree, 'content', 0, !only)
  if (only && !lines.length) {
    console.error(`No topic with id "${only}".`)
    process.exitCode = 1
  } else {
    if (!only) console.log(`# content/ index (${Object.keys(topics).length} topics, languages: ${languages.join(', ')}). Path = ancestor ids joined by "/" under content/.`)
    console.log(lines.join('\n'))
  }
} catch (error) {
  if (!(error instanceof ContentError)) throw error
  console.error(error.message)
  process.exitCode = 1
}
