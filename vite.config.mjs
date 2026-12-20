import vue from '@vitejs/plugin-vue2'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => {
  const minified = mode === 'lib-min'
  const library = mode === 'lib' || minified

  return {
    base: './',
    plugins: [vue()],
    build: library ? {
      copyPublicDir: false,
      emptyOutDir: !minified,
      minify: minified,
      lib: {
        entry: 'src/index.js',
        name: 'v-monaco',
        formats: minified ? ['umd'] : ['cjs', 'umd'],
        fileName: format => {
          if (format === 'cjs') return 'v-monaco.common.js'
          return minified ? 'v-monaco.umd.min.js' : 'v-monaco.umd.js'
        }
      },
      rollupOptions: {
        external: ['monaco-editor'],
        output: { globals: { 'monaco-editor': 'monaco' } }
      }
    } : undefined
  }
})
