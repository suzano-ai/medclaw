import { defineConfig } from 'vite';

const dashboardRoot = new URL('../dashboard', import.meta.url).pathname;

export default defineConfig({
  root: dashboardRoot,
  server: {
    port: 4173,
    strictPort: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
  build: {
    outDir: new URL('./dist-renderer', import.meta.url).pathname,
    emptyOutDir: true,
  },
});
