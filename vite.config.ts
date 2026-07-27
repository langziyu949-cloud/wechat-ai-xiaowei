import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { sites } from './build/sites-vite-plugin.mjs'

export default defineConfig({
  plugins: [react(), sites()],
})
