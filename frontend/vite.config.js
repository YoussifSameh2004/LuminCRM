import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",  // force IPv4 instead of ::1
    port: 5174,         // change port (5173 → 5174)
  },
});