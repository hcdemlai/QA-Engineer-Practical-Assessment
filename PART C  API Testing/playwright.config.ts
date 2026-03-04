import "dotenv/config";
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  retries: 0,
  workers: 3,
  timeout: 30_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "https://reqres.in/api/"
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" }
    },
    // {
    //   name: "firefox",
    //   use: { browserName: "firefox" }
    // },
    // {
    //   name: "webkit",
    //   use: { browserName: "webkit" }
    // }
  ]
});
