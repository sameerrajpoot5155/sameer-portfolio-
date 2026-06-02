/**
 * Vite configuration for the Sameer Ali portfolio SPA.
 * Enables the React plugin for JSX, Fast Refresh, and optimized production builds.
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
