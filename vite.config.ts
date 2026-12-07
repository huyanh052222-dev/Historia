import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Both the dev server and the production preview must proxy API/uploads to the
// backend so the browser talks to a single origin. Without preview.proxy,
// `vite preview` would send /api requests to the static server (port 4173),
// surfacing as a CORS "Nguồn truy cập không được phép." error.
const proxy = {
  '/api': {
    target: 'http://localhost:4000',
    changeOrigin: true,
  },
  '/uploads': {
    target: 'http://localhost:4000',
    changeOrigin: true,
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      ignored: ['**/server/**', '**/docs/**'],
    },
    proxy,
  },
  preview: {
    proxy,
  },
})
