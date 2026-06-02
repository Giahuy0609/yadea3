import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // Giúp đường dẫn ảnh và script luôn đúng khi deploy ở bất kỳ folder nào
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler' // <--- Thêm dòng này để sửa lỗi legacy-js-api
      }
    }
  }
});