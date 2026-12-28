import { defineConfig, devices } from '@playwright/test';

// 검색 인덱스는 빌드 결과에만 있으므로 항상 build 후 preview에서 테스트한다.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  forbidOnly: Boolean(process.env['CI']),
  reporter: 'line',
  use: { baseURL: 'http://localhost:4321', ...devices['Desktop Chrome'] },
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4321/',
    reuseExistingServer: !process.env['CI'],
  },
});
