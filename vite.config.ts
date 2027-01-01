import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/taskflow/',
  devtools: false,
  plugins: [react()],
})