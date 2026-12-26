import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "frontend/tests",
  use: {
    browserName: "chromium",
    channel: process.platform === "win32" ? "msedge" : undefined,
    headless: true,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 860 } } },
    { name: "mobile", use: { viewport: { width: 375, height: 812 } } },
  ],
});
