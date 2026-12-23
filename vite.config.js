import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' lets the site work at any GitHub Pages address
export default defineConfig({ base: './', plugins: [vue({ template: { transformAssetUrls: false } })] })
