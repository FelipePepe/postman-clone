import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin({ exclude: [] })],
    build: {
      outDir: 'dist/main',
      rollupOptions: {
        external: ['better-sqlite3']
      }
    },
    resolve: {
      alias: {
        '@/main': resolve(__dirname, 'src/main'),
        '@/shared': resolve(__dirname, 'src/shared')
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      outDir: 'dist/preload'
    },
    resolve: {
      alias: {
        '@/preload': resolve(__dirname, 'src/preload'),
        '@/shared': resolve(__dirname, 'src/shared')
      }
    }
  },
  renderer: {
    build: {
      outDir: 'dist/renderer'
    },
    resolve: {
      alias: {
        '@/renderer': resolve(__dirname, 'src/renderer'),
        '@/shared': resolve(__dirname, 'src/shared')
      }
    },
    plugins: [react()]
  }
})
