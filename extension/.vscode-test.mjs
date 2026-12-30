import { defineConfig } from '@vscode/test-cli'
import { mkdirSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const root = mkdtempSync(join(tmpdir(), 'zone-test-'))
const workspaceFolder = join(root, 'sample')
mkdirSync(workspaceFolder)

export default defineConfig({
  files: 'test/host.test.cjs',
  workspaceFolder,
  ...(process.env.ZONE_CODE ? { useInstallation: { fromPath: process.env.ZONE_CODE } } : { version: '1.100.0' }),
  launchArgs: [
    '--user-data-dir=' + join(root, 'profile'),
    '--extensions-dir=' + join(root, 'extensions'),
    '--disable-extensions', '--disable-workspace-trust', '--skip-welcome', '--skip-release-notes'
  ],
  mocha: { ui: 'tdd', timeout: 15000 }
})
