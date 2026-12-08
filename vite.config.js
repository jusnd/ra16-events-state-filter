import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // base нужен для GitHub Pages: сайт живёт по адресу
  // https://<user>.github.io/ra16-events-state-filter/
  base: '/ra16-events-state-filter/',
})
