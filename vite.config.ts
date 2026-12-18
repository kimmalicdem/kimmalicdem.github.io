import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages base path.
// - "/" is correct for https://USERNAME.github.io/ (a root site) or a custom domain.
// - If deploying to https://USERNAME.github.io/REPOSITORY_NAME/, use "/REPOSITORY_NAME/".
export default defineConfig({
  plugins: [react()],
  base: '/',
})
