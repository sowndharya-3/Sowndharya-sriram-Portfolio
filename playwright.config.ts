import { defineConfig } from '@playwright/test';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import path from 'node:path';

// Synced directories can lock a trace while Chromium is closing. Keep the
// traces in a dedicated per-workspace temp folder and the report in the repo.
const synced =
  process.platform === 'win32' && /[\\/]OneDrive(?:[ -][^\\/]*)?[\\/]/i.test(process.cwd());
const workspaceId = createHash('sha256').update(process.cwd()).digest('hex').slice(0, 12);
export default defineConfig({
  testDir: './tests/browser',
  outputDir: synced ? path.join(tmpdir(), 'sowndharya-playwright', workspaceId) : 'test-results',
  fullyParallel: false,
  workers: 1,
  timeout: 45000,
  expect: { timeout: 8000 },
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: {
    baseURL: 'http://127.0.0.1:3000',
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run preview',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: true,
    timeout: 30000,
  },
});
