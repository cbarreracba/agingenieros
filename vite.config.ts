import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/', // Absolute root path so nested /proyectos/:slug routes resolve assets
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('firebase/auth') || id.includes('firebase/storage') || id.includes('@firebase/auth') || id.includes('@firebase/storage')) {
            return 'vendor-firebase-admin';
          }
          if (id.includes('firebase')) return 'vendor-firebase-db';
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (id.includes('quill') || id.includes('react-quill')) return 'vendor-editor';
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('react-helmet-async')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
})
