import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,       // Dev server port
    open: true,       // Auto-open browser when you run `npm run dev`
    strictPort: true, // Fail if port 5173 is already in use
    proxy: {
      // Example: forward API calls to your Spring Boot backend
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
