import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Todo-app/',
  plugins: [react()],
  base: '/Todo-app/',
  server: {
    port: 3000,
  }
})
