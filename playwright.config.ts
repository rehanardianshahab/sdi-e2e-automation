import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 180000,
  expect: {
    timeout: 65000,
  },
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list']
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://portal-frontend.sdi.work.gd',
    trace: 'on-first-retry',
    screenshot: 'on',
    video: 'on-first-retry',
    headless: process.env.HEADLESS === 'true',
    viewport: process.env.HEADLESS === 'true' ? { width: 1920, height: 1080 } : null,
    launchOptions: {
      args: ['--start-maximized']
    }
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: process.env.HEADLESS === 'true' ? { width: 1920, height: 1080 } : null
      },
    },
  ],
});

