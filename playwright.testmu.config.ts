import 'dotenv/config';
import { defineConfig, type PlaywrightTestConfig } from '@playwright/test';

type CloudTarget = {
  name: string;
  browserName: 'chromium' | 'webkit';
  cloudBrowserName: 'Chrome' | 'pw-webkit';
  platform: string;
};

const username = process.env.LT_USERNAME;
const accessKey = process.env.LT_ACCESS_KEY;

if (!username || !accessKey) {
  throw new Error(
    'Missing TestMu AI credentials. Set LT_USERNAME and LT_ACCESS_KEY before running cloud tests.',
  );
}

const buildName =
  process.env.LT_BUILD_NAME ?? `Playwright TestMu Assignment ${new Date().toISOString()}`;

const targets: CloudTarget[] = [
  {
    name: 'Windows 10 - Chrome',
    browserName: 'chromium',
    cloudBrowserName: 'Chrome',
    platform: 'Windows 10',
  },
  {
    name: 'macOS Monterey - WebKit',
    browserName: 'webkit',
    cloudBrowserName: 'pw-webkit',
    platform: 'MacOS Monterey',
  },
];

function wsEndpoint(target: CloudTarget): string {
  const capabilities = {
    browserName: target.cloudBrowserName,
    browserVersion: 'latest',
    'LT:Options': {
      platform: target.platform,
      build: buildName,
      name: target.name,
      projectName: 'Playwright 101 - Selenium Playground',
      user: username,
      accessKey,
      network: true,
      video: true,
      console: true,
      resolution: '1920x1080',
    },
  };

  return `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
    JSON.stringify(capabilities),
  )}`;
}

const projects: PlaywrightTestConfig['projects'] = targets.map((target) => ({
  name: target.name,
  use: {
    browserName: target.browserName,
    connectOptions: {
      wsEndpoint: wsEndpoint(target),
      timeout: 120_000,
    },
  },
}));

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  timeout: 120_000,
  expect: {
    timeout: 15_000,
  },
  retries: 1,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.testmuai.com',
    viewport: { width: 1920, height: 1080 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects,
});
