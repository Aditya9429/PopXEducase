import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/EducasePopX/",   // 👈 must match your GitHub repo name
  build: {
    outDir: "dist"         // default is dist, but we keep explicit
  }
})
