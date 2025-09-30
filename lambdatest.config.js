require("dotenv").config();

const lambdaTestConfig = {
  user: process.env.LAMBDATEST_USERNAME || "your_username",
  key: process.env.LAMBDATEST_ACCESS_KEY || "your_access_key",
  server: "hub.lambdatest.com",

  capabilities: [
    {
      platform: "Windows 10",
      browserName: "Chrome",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Chrome Windows",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
    },
    {
      platform: "Windows 10",
      browserName: "Firefox",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Firefox Windows",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
    },
    {
      platform: "macOS Monterey",
      browserName: "Safari",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Safari Mac",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
    },
    {
      platform: "Windows 10",
      browserName: "MicrosoftEdge",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Edge Windows",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
    },
  ],
};

module.exports = lambdaTestConfig;
