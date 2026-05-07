import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: [
      {
        find: '@minimalist/shared/styles',
        replacement: path.resolve(__dirname, '../../shared/frontend/src/styles/index.css'),
      },
      {
        find: '@minimalist/shared',
        replacement: path.resolve(__dirname, '../../shared/frontend/src/index.ts'),
      },
    ],
    dedupe: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
  },
})
