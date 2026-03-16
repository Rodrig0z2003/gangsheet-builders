import { defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    }
  },
  build: {
    target: 'esnext',
  },
  server: {
    proxy: {
      '/api': {
        target: 'https://gangsheetbuilder.dtftransfersaffordable.com',
        changeOrigin: true,
        secure: false,
      },
      '/ai-vectorizer': {
        target: 'https://vectorizer.ai',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/ai-vectorizer/, '/api/v1'),
      },
    },
  }
})