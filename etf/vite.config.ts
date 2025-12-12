import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'etf', // Unique name for the host application
      filename: 'remoteEntry.js', // Output file for the remote entry
      exposes: {
        './home': './src/features/home.jsx', // Export the home component as a remote entry
      },
      shared: ['react', 'react-dom'],
    }),
  ],
})
