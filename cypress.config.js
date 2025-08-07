// cypress.config.js
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Base URL for the application
    baseUrl: "https://duckduckgo.com",

    // Viewport settings
    viewportWidth: 1280,
    viewportHeight: 720,

    // Timeouts
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    pageLoadTimeout: 30000,

    // Retry configuration for flaky tests
    retries: {
      runMode: 2,
      openMode: 0,
    },

    // Video and screenshot settings
    video: true,
    videoCompression: 32,
    videosFolder: "cypress/videos",
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/screenshots",

    // Test isolation
    testIsolation: true,

    // Spec patterns
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",

    // Support file
    supportFile: "cypress/support/e2e.js",

    // Environment variables
    env: {
      SEARCH_TIMEOUT: 15000,
      MAX_RETRIES: 3,
    },

    setupNodeEvents(on, config) {
      // Task for logging
      on("task", {
        log(message) {
          console.log(message);
          return null;
        },
        table(message) {
          console.table(message);
          return null;
        },
      });

      // Custom plugin events can be added here
      return config;
    },
  },
});
