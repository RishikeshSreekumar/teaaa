import { copyFile } from 'node:fs/promises'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Routing is client-side, so a static host asked for /tea/matcha directly —
 * a hard reload, a bookmark, a shared link — has no such file and 404s.
 * Netlify and friends read public/_redirects; GitHub Pages instead serves
 * 404.html, so ship a copy of the shell under that name too.
 */
function spaFallback() {
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    async closeBundle() {
      const out = path.resolve('dist')
      await copyFile(path.join(out, 'index.html'), path.join(out, '404.html'))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallback()],
  server: { port: 5180 },
})
