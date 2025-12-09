const { defineConfig } = require("cypress");
const allureWriter = require('@shelex/cypress-allure-plugin/writer');

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://one.fracttal.com",
    chromeWebSecurity: false,
    experimentalModifyObstructiveCode: true,
    defaultCommandTimeout: 30000,
    pageLoadTimeout: 60000,
    browser: "chrome",
    video: true,

    setupNodeEvents(on, config) {
      // Integrar Allure Reporter
      allureWriter(on, config);

      // Variables de entorno
      config.env = {
        userEmail: process.env.USER_EMAIL,
        userPassword: process.env.USER_PASSWORD,
        allure: true, // importante para activar Allure
      };

      return config;
    },
  },

  // NO usar cypress-multi-reporters
  reporter: "spec", // el reporter normal de consola
});
