import { defineConfig } from 'vite';
import { assetGateway } from './asset-gateway.js';

// Development and CI use the separate FastAPI repo on port 8000.
// Production's exact allowlisted rewrite remains in vercel.json.
const apiOrigin = new URL(process.env.GOLFDB_API_ORIGIN || 'http://127.0.0.1:8000');
if (!['http:', 'https:'].includes(apiOrigin.protocol) ||
    apiOrigin.username || apiOrigin.password || apiOrigin.pathname !== '/' ||
    apiOrigin.search || apiOrigin.hash) {
  throw new Error('GOLFDB_API_ORIGIN must be a bare HTTP(S) origin');
}

export default defineConfig({
  plugins: [assetGateway(apiOrigin)],
  server: {
    watch: { ignored: ['**/storybook-static/**'] },
    proxy: {
      '/api/health': {
        target: apiOrigin.origin,
        changeOrigin: true,
        rewrite: () => '/health',
      },
    },
  },
});
