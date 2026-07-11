import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base keeps asset URLs portable, so the same `dist/` works whether
  // it's served from the domain root (4xm.dev) or a sub-path, and survives a
  // future server/domain migration without a rebuild.
  base: './',
  server: {
    port: 5173,
    host: true, // expose on the LAN while developing on the Ubuntu VM
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
