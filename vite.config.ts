import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

export default defineConfig({
  plugins: [react(), cssInjectedByJsPlugin()],
  test: {
    environment: 'jsdom',
  },

  build: {
    lib: {
      // 1. Definišemo više ulaznih tačaka koje odgovaraju package.json eksportima
      entry: {
        index: 'src/index.ts',
        'renderers/rendererRegistry': 'src/renderers/rendererRegistry.tsx',
        'renderers/builtInRenderers': 'src/renderers/builtInRenderers.ts',
      },
      formats: ['es'],
    },

    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'recharts',
      ],
      output: {
        // 2. Osiguravamo da izlazni fajlovi prate tačnu strukturu putanja
        entryFileNames: '[name].js',
      },
    },
  },
});