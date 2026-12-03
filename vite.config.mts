import react from '@vitejs/plugin-react' // Using the OXC version of the React plugin
import { defineConfig } from 'vite'
// 让 Vite 能够自动读取和使用 tsconfig.json 中定义的路径映射（path mapping）
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
import tailwindcss from '@tailwindcss/vite'
import { codeInspectorPlugin } from 'code-inspector-plugin'
export default defineConfig({
  plugins: [
    codeInspectorPlugin({
      bundler: 'vite',
    }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
})
