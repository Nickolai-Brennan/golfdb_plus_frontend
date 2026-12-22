import { defineConfig } from 'vite';

// Mirror production's exact, public health route (no arbitrary API proxy).
export default defineConfig({
  server: {
    proxy: {
      '/api/health': {
        target: 'https://golfdb-plus-fastapi-7vak.onrender.com',
        changeOrigin: true,
        rewrite: () => '/health',
      },
    },
  },
})
