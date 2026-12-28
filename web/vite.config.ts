import { devtools } from '@tanstack/devtools-vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Must stay first: it reads the JSX before other plugins transform it.
    devtools({
      injectSource: { enabled: true },
      consolePiping: { enabled: true },
      removeDevtoolsOnBuild: true,
    }),
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:3000',
    },
  },
});
