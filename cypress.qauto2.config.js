const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://guest:welcome2qauto@qauto2.forstudy.space',
    retries: {
      runMode: 1,
      openMode: 0
    },
    env: {
      'USER_EMAIL': 'bezschastna.yuliia+4@gmail.com',
      'USER_PASSWORD': '123456aA'
    },
    // viewportHeight: 200,
    // viewportWidth: 300
    defaultCommandTimeout: 8000,
    pageLoadTimeout: 30000,
    video: true,
    screenshotOnRunFailure: true
  },
  projectId: "axofa4",
});