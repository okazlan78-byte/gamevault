import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/gamevault/',
  server: {
    allowedHosts: ['33e58bc7-5fce-4829-a869-44a62a3a73a4--5173.westus2.adcproxy.io'],
  },
  plugins: [react(), tailwindcss()],
})
