import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base + HashRouter => works on any GitHub Pages path.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const sample = env.VITE_DATASET === 'sample';
  return {
    base: './',
    publicDir: sample ? false : 'public',
    plugins: [
      react(),
      {
        name: 'sample-html',
        transformIndexHtml(html) {
          if (!sample) return html;
          return html
            .replace(/<meta name="description"[^>]*\/>/, '<meta name="description" content="Portfolio de ejemplo / Sample portfolio" />')
            .replace(/<title>.*?<\/title>/, '<title>Portfolio de ejemplo / Sample portfolio</title>');
        },
      },
    ],
  };
});
