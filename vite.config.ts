import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Dev: el navegador habla con :5173 y Vite reenvía /api a Spring. Mismo origen = sin CORS.
    proxy: { '/api': 'http://localhost:8080' },
  },
})
