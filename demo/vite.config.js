import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The demo uses the package as an app gets it: react-headroom from the
// workspace, so its built dist/ (run `pnpm build` at the root first). dedupe
// keeps one React: the package's files sit outside demo/ and would otherwise
// resolve the root's React.
export default defineConfig({
  base: '/react-headroom/',
  plugins: [react()],
  resolve: { dedupe: ['react', 'react-dom'] },
})
