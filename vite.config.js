import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { config } from 'dotenv';

config();

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': process.env
  },
  server: {
    host: '0.0.0.0', // Expose to the network
    port: 5173, // Optional: Change if needed
    mimeTypes: {
      'application/javascript': ['js'],
      'text/javascript': ['js']
    }
  }
});
