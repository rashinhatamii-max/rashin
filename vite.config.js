import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Sandbox preview: the proxy forwards the preview hostname, and the sandbox id
// changes on every rebuild, so allow the whole sandbox host domain. Outside the
// preview (BASE44_PREVIEW_MODE unset) the default host check stays in place.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts:
      previewMode && sandboxDomain ? [`.${sandboxDomain}`] : undefined,
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
