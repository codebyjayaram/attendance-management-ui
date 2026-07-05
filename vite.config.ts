import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
 // base: '/',
  base: '/ams-backend/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8084/customer-mgmt',
        changeOrigin: true,
      },
      '/ams-backend': {
        target: 'http://localhost:8081',
        changeOrigin: true,
      },
    },
  },
})
