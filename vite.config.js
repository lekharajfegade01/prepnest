import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Writes sw.js with the list of built files, so the installed app works offline.
function serviceWorker() {
  return {
    name: 'service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const extra = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']
      const files = [...extra, ...Object.keys(bundle).filter((name) => name !== 'index.html')]
      const source = readFileSync('src/pwa/sw.js', 'utf8')
        .replaceAll('__VERSION__', () => String(Date.now()))
        .replace('const FILES = __FILES__', () => `const FILES = ${JSON.stringify(files)}`)
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

export default defineConfig({
  plugins: [react(), serviceWorker()],
  base: './', // lets the site work at any address, including GitHub Pages
  worker: { format: 'es' },
})
