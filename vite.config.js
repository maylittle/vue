import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      // Punto de entrada que acabamos de limpiar en el paso 1 [cite: 160]
      entry: resolve(__dirname, 'src/index.js'), 
      name: 'MayDevUI',
      fileName: (format) => `may-dev-ui.${format}.js`,
    },
    rollupOptions: {
      // No incluimos React en el paquete final [cite: 164, 165]
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
});