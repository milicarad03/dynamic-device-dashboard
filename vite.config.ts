import { configDefaults, defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

export default defineConfig({
  plugins: [react(), cssInjectedByJsPlugin()],
  test: {
    environment: 'jsdom',
    exclude: [
      ...configDefaults.exclude,
      'src/performance/**',
    ],
  },

  build: {
    lib: {
      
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
        entryFileNames: '[name].js',
      },
    },
  },
});