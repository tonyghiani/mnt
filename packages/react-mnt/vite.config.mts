import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import viteTsconfigPaths from 'vite-tsconfig-paths';

import packageJson from './package.json';

export default defineConfig(() => ({
  plugins: [react(), viteTsconfigPaths()],
  build: {
    minify: false,
    lib: {
      entry: resolve('src', 'index.tsx'),
      name: 'react-mnt',
      fileName: (_format, name) => `${name}.js`
    },
    rollupOptions: {
      output: [
        {
          dir: 'dist/esm',
          format: 'esm',
          preserveModules: true,
          preserveModulesRoot: 'src'
        },
        {
          dir: 'dist/cjs',
          format: 'cjs',
          preserveModules: true,
          preserveModulesRoot: 'src'
        }
      ],
      external: [
        ...Object.keys(packageJson.dependencies).map(dep => new RegExp(dep)),
        ...Object.keys(packageJson.peerDependencies),
        /^node:.*/,
        'react/jsx-runtime'
      ]
    }
  }
}));
