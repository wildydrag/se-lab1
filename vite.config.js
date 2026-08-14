import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/se-lab1/', // نام مخزن خود را اینجا بگذارید
})
