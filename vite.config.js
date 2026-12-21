import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](?:react|react-dom|scheduler)[\\/]/,
              priority: 20,
            },
            {
              name: 'supabase-vendor',
              test: /node_modules[\\/]@supabase[\\/]/,
              priority: 15,
            },
            {
              name: 'router-vendor',
              test: /node_modules[\\/]react-router(?:-dom)?[\\/]/,
              priority: 15,
            },
            {
              name: 'vendor',
              test: /node_modules/,
              priority: 0,
            },
          ],
        },
      },
    },
  },
});