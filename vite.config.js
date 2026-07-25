import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
    base: '/Online-Application-Portal/',
  // server: { port: 5173 },
});
