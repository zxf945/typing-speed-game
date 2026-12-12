import react from '@vitejs/plugin-react' // Using the OXC version of the React plugin
import { defineConfig } from 'vite'

// https://vite.dev/config/
import tailwindcss from '@tailwindcss/vite'
import { codeInspectorPlugin } from 'code-inspector-plugin'
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    codeInspectorPlugin({
      bundler: 'vite',
    }),
    react(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: 'faker',
              test: /node_modules[\\/]@faker-js[\\/]faker[\\/]/,
              priority: 30,
            },
            {
              name: 'motion',
              test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/,
              priority: 30,
            },
            {
              name: 'icons',
              test: /node_modules[\\/]react-icons[\\/]/,
              priority: 30,
            },
            {
              name: 'vendor',
              test: /node_modules/,
              priority: 10,
              maxSize: 400 * 1024,
            },
          ],
        },
      },
    },
  },
})
