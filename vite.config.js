import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://192.168.81.211:8000', // ngrok use karein to yahan ngrok wala URL likhein
        changeOrigin: true,
        secure: false,
      },
    },
  },
})