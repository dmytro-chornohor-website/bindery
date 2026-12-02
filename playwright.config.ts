import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
// Locally the Chromium projects use the installed Chrome; CI installs Playwright's Chromium.
const CHROME = process.env.CI ? undefined : "chrome";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
    // Smooth scrolling keeps elements moving for a second after every scroll, and Playwright waits for
    // still targets — on a slow CI machine that adds up to timeouts. Reduced motion turns the smoothing off;
    // the tests about motion itself opt back in.
    reducedMotion: "reduce",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: CHROME, viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: CHROME }, testMatch: /reader\.spec\.ts/ },
    // Desktop Safari's engine, on demand (`npm run test:e2e:safari`): CI installs Chromium only.
    ...(process.env.SAFARI
      ? [{ name: "safari", use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 } } }]
      : []),
  ],
  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
