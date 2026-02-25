import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/control-acceso/',
  plugins: [react()],
  server: {
    port: 3050,
    strictPort: true,
    host: true, // Listen on all local IPs
  }
})
