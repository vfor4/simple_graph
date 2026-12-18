import { realpathSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/simple_graph/',
  // On Windows the working directory can arrive as "c:\..." while node_modules resolve to "C:\...".
  // Rollup then treats them as different files and bundles React twice, which crashes the app at runtime
  // ("Cannot read properties of null (reading 'useContext')"). Using the real on-disk path avoids that.
  root: realpathSync.native(process.cwd()),
  resolve: { dedupe: ['react', 'react-dom'] },
  plugins: [react()],
})
