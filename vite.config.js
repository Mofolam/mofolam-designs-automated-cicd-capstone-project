import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],

  test: {
    include: ['src/test/**/*.test.jsx'],
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: true,

    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/App.jsx'],
      exclude: ['src/test/**']
    }
  }
})