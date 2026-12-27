import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    // The Sync tests run real git many times: about 2 seconds each on Windows, and more on a busy machine.
    testTimeout: 20_000,
  },
});
