import { relative, isAbsolute } from 'node:path'
import type { Plugin } from 'vite'
import { loadContent } from './loadContent.ts'

const VIRTUAL_ID = 'virtual:knowledge-content'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

/**
 * Serves the validated `content/` folder as `virtual:knowledge-content` ({ tree, topics }).
 * Invalid content fails `vite build` and shows the error overlay in dev; editing any content file reloads the page.
 */
export function contentPlugin({ contentDir, languages }: { contentDir: string; languages: string[] }): Plugin {
  const isContent = (file: string) => {
    const path = relative(contentDir, file)
    return !!path && !path.startsWith('..') && !isAbsolute(path)
  }

  return {
    name: 'knowledge-content',
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
    load(id) {
      if (id !== RESOLVED_ID) return
      const { tree, topics } = loadContent(contentDir, languages)
      return `export const tree = ${JSON.stringify(tree)}\nexport const topics = ${JSON.stringify(topics)}\n`
    },
    configureServer(server) {
      server.watcher.add(contentDir)
      const reload = (file: string) => {
        if (!isContent(file)) return
        const module = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      }
      for (const event of ['add', 'change', 'unlink', 'addDir', 'unlinkDir'] as const) server.watcher.on(event, reload)
    },
  }
}
