import { spawnSync } from 'node:child_process'
import path from 'node:path'

const service = (process.env.CLOUDBASE_SERVICE_PATH || 'xiaozhou1').replace(/^\/+|\/+$/g, '')
const publicBasePath = process.env.CLOUDBASE_PUBLIC_BASE_PATH || '/'

if (!service || service.includes('..')) {
  throw new Error('CLOUDBASE_SERVICE_PATH must be a single service path, for example: xiaozhou')
}

const viteCli = path.resolve('node_modules', 'vite', 'bin', 'vite.js')
const result = spawnSync(process.execPath, [
  viteCli, 'build', '--outDir', `cloudbase-${service}`, '--emptyOutDir',
], {
  stdio: 'inherit',
  env: { ...process.env, DEPLOY_BASE_PATH: publicBasePath, OBFUSCATE_CLIENT: 'true' },
})

process.exit(result.status ?? 1)
