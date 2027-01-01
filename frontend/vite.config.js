import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // Calls to /api go to Spring Boot, so the browser sees one origin and CORS is not needed.
    proxy: { '/api': 'http://localhost:8080' },
  },
})
