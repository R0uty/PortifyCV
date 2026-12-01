import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { APP_VIEWS, PATH_TO_VIEW } from './src/utils/pageMeta.js'
import { contentSecurityPolicy } from './src/utils/contentSecurityPolicy.js'

// `vite preview` sends the Content-Security-Policy the edge worker sends
// (1.7.19), so the e2e suite, which runs against the preview, runs under
// it. Pages only: a path whose last part has a dot is a file. Not the dev
// server, whose HMR client needs inline scripts.
const previewSecurityPolicy = {
  name: 'preview-security-policy',
  configurePreviewServer(server) {
    server.middlewares.use((request, response, next) => {
      const { pathname } = new URL(request.url ?? '/', 'http://localhost')
      if (!pathname.split('/').pop().includes('.')) {
        const view = PATH_TO_VIEW.get(pathname)?.view
        response.setHeader('Content-Security-Policy', contentSecurityPolicy(APP_VIEWS.has(view)))
      }
      next()
    })
  },
}

export default defineConfig({
  plugins: [react(), previewSecurityPolicy],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react'
          }
          // Deliberately NOT grouping html2canvas/jspdf into a named vendor
          // chunk here, even though they're large (~600KB combined) — both
          // are only ever reached through exporters.js's dynamic import()
          // (idle-prefetched, see prefetchPdfExportAssets), never a static
          // import from the entry graph. A named manualChunks group gets
          // treated as part of the critical graph by Vite's modulepreload
          // injection, which added an eager <link rel="modulepreload"> for
          // it to every page's <head> — undoing the lazy-loading entirely,
          // so every landing-page visitor downloaded the PDF toolchain
          // before ever touching the builder. Leaving these unassigned lets
          // Rollup's default splitting keep them in their own async
          // chunk(s) without that eager hint.
        },
      },
    },
  },
  // Only applies to `vite dev` (and `vite preview`) — a real deployment is a
  // static file server with no Vite middleware in front of it, so these
  // don't reach production. `public/_headers` (Netlify) and `vercel.json`
  // carry the equivalent for the hosts that support custom response headers;
  // see the README's Deployment section for hosts that don't (GitHub Pages).
  server: {
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
  preview: {
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
})
