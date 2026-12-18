import { realpathSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readLanguages } from './tools/content/loadContent.ts'
import { contentPlugin } from './tools/content/vitePlugin.ts'

// On Windows the working directory can arrive as "c:\..." while node_modules resolve to "C:\...".
// Rollup then treats them as different files and bundles React twice, which crashes the app at runtime
// ("Cannot read properties of null (reading 'useContext')"). Using the real on-disk path avoids that.
const root = realpathSync.native(process.cwd())

export default defineConfig({
  root,
  base: '/simple_graph/',
  resolve: { dedupe: ['react', 'react-dom'] },
  plugins: [
    react(),
    contentPlugin({ contentDir: join(root, 'content'), languages: readLanguages(join(root, 'src', 'i18n', 'locales')) }),
  ],
})
