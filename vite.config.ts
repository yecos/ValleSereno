import { defineConfig } from 'vite';
// base relativa: el mismo build sirve para la web, el artefacto de Claude y la app de escritorio (Electron/Steam).
export default defineConfig({
  base: './',
  build: { outDir: 'dist', target: 'es2020', assetsInlineLimit: 0, chunkSizeWarningLimit: 900 }
});
