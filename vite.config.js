import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Actions deployment sets BASE_PATH to the repository name.
  // For a username.github.io repository, the base path is "/".
  base: process.env.BASE_PATH || '/',
})