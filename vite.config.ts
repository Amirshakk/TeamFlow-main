import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
<<<<<<< HEAD
  base: '/',
=======
   base: '/TeamFlow/',
>>>>>>> 2150eb1a504f3b3354e66ebf279b4f90963becc8
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})

