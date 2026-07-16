import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base keeps asset URLs portable: the same dist/ works from the
  // domain root today and survives a future server/domain migration.
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
