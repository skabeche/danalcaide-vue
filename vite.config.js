import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src/"),
      "@public": path.resolve(import.meta.dirname, "./public/"),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              debugName: 'dependencies',
              name(id) {
                return id.match(/node_modules\/([^/]+)/)?.[1] ?? null
              }
            }
          ]
        }
      }
    }
  }
})
