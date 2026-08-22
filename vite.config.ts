import path from 'path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import JavaScriptObfuscator from 'javascript-obfuscator'

const shouldObfuscate = process.env.OBFUSCATE_CLIENT === 'true'

export default defineConfig({
  // CloudBase mounts this site below /xiaozhou/. Local development stays at /.
  base: process.env.DEPLOY_BASE_PATH || '/',
  build: {
    sourcemap: false,
  },
  plugins: [tailwindcss(), ...(shouldObfuscate ? [{
    name: 'obfuscate-client-bundle',
    apply: 'build',
    renderChunk(code, chunk) {
      if (!chunk.isEntry) return null
      return {
        code: JavaScriptObfuscator.obfuscate(code, {
          compact: true,
          controlFlowFlattening: false,
          deadCodeInjection: false,
          identifierNamesGenerator: 'hexadecimal',
          renameGlobals: false,
          selfDefending: false,
          splitStrings: false,
          stringArray: true,
          stringArrayRotate: true,
          stringArrayThreshold: 0.75,
        }).getObfuscatedCode(),
        map: null,
      }
    },
  }] : [])],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@shared': path.resolve(__dirname, 'shared'),
    },
  },
})
