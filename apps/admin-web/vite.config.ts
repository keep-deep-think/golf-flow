import vue from '@vitejs/plugin-vue';
import { codeInspectorPlugin } from 'code-inspector-plugin';
import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  plugins: [
    vue(),
    command === 'serve' &&
      codeInspectorPlugin({
        bundler: 'vite',
      }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    open: '/login',
    port: 3001,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('ant-design-vue') || id.includes('@ant-design/icons-vue')) {
            return 'ant-design-vue';
          }
          if (id.includes('node_modules/vue') || id.includes('vue-router') || id.includes('pinia')) {
            return 'vue-vendor';
          }
        },
      },
    },
  },
}));
