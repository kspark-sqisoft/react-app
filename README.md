1. bun create vite@latest .

2. bun add tailwindcss @tailwindcss/vite
   (bun add -D tailwindcss postcss autoprefixer)

3. vite.config.ts
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'
   import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
plugins: [react(), tailwindcss()],
})

4. index.css
   @import "tailwindcss";

5. shadcn ui
   tsconfig.json
   {
   "files": [],
   "references": [
   {
   "path": "./tsconfig.app.json"
   },
   {
   "path": "./tsconfig.node.json"
   }
   ],
   "compilerOptions": {
   "baseUrl": ".",
   "paths": {
   "@/_": [
   "./src/_"
   ]
   }
   }
   }

vite.config.ts
import path from "path"
import { fileURLToPath } from "url"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const \_\_dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
plugins: [react(), tailwindcss()],
resolve: {
alias: {
"@": path.resolve(\_\_dirname, "./src"),
},
},
})

bunx --bun shadcn@latest init

bunx --bun shadcn@latest add --all

bun add zustand

bun add @tanstack/react-query
bun add -D @tanstack/eslint-plugin-query

bun add react-router-dom @types/react-router-dom

bun add three @react-three/fiber @react-three/drei

bun add @react-three/postprocessing

bun add motion
