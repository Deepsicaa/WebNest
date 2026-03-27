import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor':  ['react', 'react-dom', 'react-router-dom'],
          'motion':        ['framer-motion'],
          'icons':         ['@phosphor-icons/react'],
          'ui-libs':       ['react-hot-toast', '@studio-freight/lenis'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
