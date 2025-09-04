import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../backend/frontend_dist', // put build into backend
    emptyOutDir: true,                  // clear old build files before building
  },
  base: '/', // ensures assets load correctly when served from FastAPI root
})
