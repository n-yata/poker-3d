import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages はリポジトリ名のサブパスで配信されるため base を固定する
export default defineConfig({
  base: '/poker-3d/',
  plugins: [react()],
});
