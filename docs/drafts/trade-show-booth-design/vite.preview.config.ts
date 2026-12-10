import { readFile } from 'node:fs/promises'
import { defineConfig, mergeConfig, type Plugin, type UserConfig } from 'vite'
import siteConfig from '../../../vite.config'

const draftRoute = '/blog/trade-show-booth-design'
const draftJson = '/content/blog/trade-show-booth-design.json'
const source = new URL('./trade-show-booth-design.json', import.meta.url)

const previewDraft: Plugin = {
  name: 'local-trade-show-booth-draft',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use(async (request, response, next) => {
      const pathname = request.url?.split('?')[0]
      if (pathname === draftRoute || pathname === draftRoute + '/' || pathname === draftJson) {
        response.setHeader('X-Robots-Tag', 'noindex, nofollow')
      }
      if (pathname !== draftJson) return next()
      try {
        const article = await readFile(source, 'utf8')
        response.setHeader('Content-Type', 'application/json; charset=utf-8')
        response.setHeader('Cache-Control', 'no-store')
        response.end(article)
      } catch (error) {
        next(error)
      }
    })
  },
}

export default defineConfig(mergeConfig(siteConfig as UserConfig, { plugins: [previewDraft] }))
