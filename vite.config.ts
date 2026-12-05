import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/') || id.includes('node_modules\\three\\')) {
            return 'three-core';
          }
          if (id.includes('@react-three')) return 'r3f-ecosystem';
          if (id.includes('framer-motion') || id.includes('gsap')) return 'motion-libs';
          return undefined;
        },
      },
    },
  },
});
