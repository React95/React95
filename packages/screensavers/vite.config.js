import { defineConfig } from 'vite';

import pkg from './package.json';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: './src/index.ts',
        presets: './src/presets.ts',
      },
    },
    minify: false,
    rollupOptions: {
      external: [
        ...Object.keys(pkg.dependencies),
        ...Object.keys(pkg.peerDependencies),
        'react/jsx-runtime',
      ],
      output: [
        {
          dir: 'dist/esm',
          format: 'es',
          entryFileNames: '[name].mjs',
          chunkFileNames: '[name]-[hash].mjs',
        },
        {
          dir: 'dist/cjs',
          format: 'cjs',
          entryFileNames: '[name].cjs',
          chunkFileNames: '[name]-[hash].cjs',
        },
      ],
    },
  },
});
