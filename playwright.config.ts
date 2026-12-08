import { defineConfig, devices } from '@playwright/test'

const live = process.env.STUDENTJOB_TEST_URL
const local = 'http://127.0.0.1:4173/studentjob/'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  use: {
    baseURL: live || local,
    channel: process.env.STUDENTJOB_BROWSER === 'chrome' ? 'chrome' : undefined,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 960 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: live ? undefined : {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: local,
    reuseExistingServer: !process.env.CI,
  },
})
