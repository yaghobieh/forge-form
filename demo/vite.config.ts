import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import pkg from '../package.json';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@forgedevstack/forge-form': path.resolve(__dirname, '../src'),
      '@forgedevstack/forge-form/devtools': path.resolve(__dirname, '../src/devtools'),
    },
  },
  define: {
    __FORGE_FORM_VERSION__: JSON.stringify(pkg.version),
  },
});
