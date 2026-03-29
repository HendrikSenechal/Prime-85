// cypress.config.js (ESM)
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // Use env override if provided, otherwise fall back to Vite default port
    baseUrl: 'http://localhost:5173',

    // Where your specs live
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',

    // Support file (commands, global hooks, etc.)
    supportFile: 'cypress/support/e2e.js',

    // Useful defaults
    video: false,
    screenshotOnRunFailure: true,
    retries: { runMode: 2, openMode: 0 },

    viewportWidth: 1920,
    viewportHeight: 1080,

    setupNodeEvents(on, config) {
      // implement node event listeners here
      return config;
    },
  },
});
