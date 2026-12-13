import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const threeRoot = resolve(dirname(fileURLToPath(import.meta.resolve('three'))), '..')
const threeLicense = readFileSync(resolve(threeRoot, 'LICENSE'), 'utf8')
const textures = new Map<string, string>()

// Keep the download and the offline game identical. Separate the heavy texture
// data into inert blocks so the HTML parser can paint between network reads.
function streamTextures(header: string, code: string) {
  const maps = [...textures.values()]
  const total = header.length + code.length + maps.reduce((n, src) => n + src.length, 0)
  const chunkSize = 64 * 1024
  let received = header.length
  const blocks: string[] = []
  for (const [i, src] of maps.entries()) {
    for (let j = 0; j < src.length; j += chunkSize) {
      const chunk = src.slice(j, j + chunkSize)
      received += chunk.length
      const progress = Math.floor((100 * received) / total)
      blocks.push(
        '<script type="application/octet-stream" data-texture="' + i + '">' + chunk + '</script>',
        '<script>loadingProgress(' + progress + ')</script>',
      )
    }
  }
  return blocks.join('\n')
}

export default defineConfig({
  base: './',
  build: {
    assetsInlineLimit: 4 * 1024 * 1024,
    modulePreload: false,
    chunkSizeWarningLimit: 4096,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  plugins: [
    {
      name: 'stream-textures',
      apply: 'build',
      enforce: 'pre',
      load(id) {
        const normalized = id.replace(/\\/g, '/')
        if (!normalized.endsWith('.jpg') || !normalized.includes('/src/textures/')) return
        textures.set(normalized, 'data:image/jpeg;base64,' + readFileSync(id, 'base64'))
        const index = [...textures.keys()].indexOf(normalized)
        return (
          'export default Array.from(document.querySelectorAll(\'[data-texture="' +
          index +
          '"]\'), t => t.textContent).join("")'
        )
      },
    },
    {
      name: 'inline-scene',
      enforce: 'post',
      generateBundle(_opts, files) {
        const html = files['index.html']
        if (html.type !== 'asset') this.error('Missing HTML entry')
        const main = Object.values(files).find((file) => file.type === 'chunk' && file.isEntry)
        if (!main || main.type !== 'chunk') this.error('Missing game code')
        const code = main.code.replace(/<\/script/gi, '<\\/script')
        const source = String(html.source)
        const shell = source.replace(/<script type="module"[^>]* src="[^"]+"><\/script>/, '')
        if (shell === source || !shell.includes('</body>') || !textures.size)
          this.error('Cannot embed the scene')
        const body = [
          '<!--\n' + threeLicense + '-->',
          streamTextures(shell, code),
          '<script type="module">' + code + '</script>',
          '</body>',
        ]
        html.source = shell.replace('</body>', () => body.join('\n'))
        delete files[main.fileName]
      },
    },
  ],
})
