import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const criticalCss = readFileSync(resolve(__dirname, 'src/styles/critical.css'), 'utf-8');

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inline-critical-css',
      transformIndexHtml(html) {
        return html.replace(
          '<!-- CRITICAL_CSS -->',
          `<style id="critical-css">${criticalCss}</style>`,
        );
      },
    },
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
    include: ['tests/unit/**/*.test.{js,jsx}', 'tests/integration/**/*.test.{js,jsx}'],
  },
});
