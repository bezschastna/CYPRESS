const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://guest:welcome2qauto@qauto.forstudy.space',
    retries: {
      runMode:0,
      openMode:0
    },
    // viewportHeight: 1000,
    // viewportWidth:1000,
    defaultCommandTimeout: 8000,
    pageLoadTimeout: 30000,
    video: true,
    screenshotOnRunFailure: true
  },
  projectId: "w3fefo"
});
