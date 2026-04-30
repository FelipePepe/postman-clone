import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    resolve: {
      alias: {
        '@/main': resolve(__dirname, 'src/main'),
        '@/shared': resolve(__dirname, 'src/shared')
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    resolve: {
      alias: {
        '@/preload': resolve(__dirname, 'src/preload'),
        '@/shared': resolve(__dirname, 'src/shared')
      }
    }
  },
  renderer: {
    resolve: {
      alias: {
        '@/renderer': resolve(__dirname, 'src/renderer'),
        '@/shared': resolve(__dirname, 'src/shared')
      }
    },
    plugins: [react()]
  }
})
