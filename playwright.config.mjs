import { defineConfig } from '@playwright/test'

const baseURL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:3124'
export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 65000,
  use: {
    channel: process.env.TEST_BROWSER || (process.platform === 'win32' ? 'chrome' : undefined),
    baseURL, viewport: {width:1440,height:900}, actionTimeout: 12000,
    launchOptions: {args:['--enable-unsafe-swiftshader']},
  },
  webServer: process.env.PORTFOLIO_URL ? undefined : {
    command: 'npm run preview -- --host 127.0.0.1 --port 3124 --quiet',
    url: baseURL, reuseExistingServer:true, timeout:120000,
  }
})
