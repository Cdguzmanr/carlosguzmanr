import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: true,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (
            id.includes('react-markdown') ||
            id.includes('remark-') ||
            id.includes('rehype-') ||
            id.includes('unified') ||
            id.includes('mdast') ||
            id.includes('micromark') ||
            id.includes('hast') ||
            id.includes('vfile')
          ) {
            return 'vendor-markdown';
          }
          if (id.includes('embla-carousel')) return 'vendor-carousel';
          if (id.includes('react-router')) return 'vendor-router';
          if (
            id.includes('\\react\\') ||
            id.includes('/react/') ||
            id.includes('\\react-dom\\') ||
            id.includes('/react-dom/')
          ) {
            return 'vendor-react';
          }
        },
      },
    },
  },
})
