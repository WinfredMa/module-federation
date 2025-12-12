import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'dashboard', // Unique name for the host application
      filename: 'remoteEntry.js', // Output file for the remote entry
      remotes: {
        etf: 'http://localhost:5175/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom'],
    })
  ],

})
