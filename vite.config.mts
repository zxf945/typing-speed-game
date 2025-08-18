import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-oxc' // Using the OXC version of the React plugin
// 让 Vite 能够自动读取和使用 tsconfig.json 中定义的路径映射（path mapping）
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
import tailwindcss from '@tailwindcss/vite'
import { codeInspectorPlugin } from 'code-inspector-plugin'
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    tsconfigPaths(),
    codeInspectorPlugin({
      bundler: 'vite',
    }),
  ],
})
