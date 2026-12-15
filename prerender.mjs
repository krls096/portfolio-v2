// Post-build: renderiza la app (ES) y la inyecta en dist/index.html
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const serverEntry = path.resolve('dist-ssr/entry-server.js')
const { render } = await import(pathToFileURL(serverEntry).href)
const html = render()
const file = path.resolve('dist/index.html')
const tpl = readFileSync(file, 'utf-8')
if (!tpl.includes('<!--app-html-->')) throw new Error('Falta <!--app-html--> en dist/index.html')
writeFileSync(file, tpl.replace('<!--app-html-->', html))
rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log('Prerender OK:', html.length, 'bytes')
