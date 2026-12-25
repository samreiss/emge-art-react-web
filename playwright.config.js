import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60000, //1 minute
  retries: 2,
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    baseURL: 'http://127.0.0.1:4179',
    screenshot: 'only-on-failure', // Capture screenshots on test failures
  },
  webServer: {
    command: 'yarn dev --host 127.0.0.1 --port 4179 --strictPort',
    url: 'http://127.0.0.1:4179',
    timeout: 120 * 1000, // Wait for 2 minutes to start the server
    reuseExistingServer: false,
  },
  projects: [
    { name: 'Chromium', use: { browserName: 'chromium' } },
    { name: 'Firefox', use: { browserName: 'firefox' } },
    { name: 'WebKit', use: { browserName: 'webkit' } },
  ]
});
