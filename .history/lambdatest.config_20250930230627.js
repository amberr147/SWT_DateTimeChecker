// Load environment variables from .env file
require("dotenv").config();

const lambdaTestConfig = {
  user: process.env.LAMBDATEST_USERNAME || "your_username",
  key: process.env.LAMBDATEST_ACCESS_KEY || "your_access_key",
  server: "hub.lambdatest.com",

  capabilities: [
    // Desktop browsers
    {
      platform: "Windows 10",
      browserName: "Chrome",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Chrome Windows",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
      tunnel: true,
      tunnelName: "DateTimeCheckerTunnel",
    },
    {
      platform: "Windows 10",
      browserName: "Firefox",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Firefox Windows",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
      tunnel: true,
      tunnelName: "DateTimeCheckerTunnel",
    },
    {
      platform: "macOS Monterey",
      browserName: "Safari",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Safari Mac",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
      tunnel: true,
      tunnelName: "DateTimeCheckerTunnel",
    },
    {
      platform: "Windows 10",
      browserName: "MicrosoftEdge",
      version: "latest",
      resolution: "1920x1080",
      name: "Date Time Checker - Edge Windows",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
      tunnel: true,
      tunnelName: "DateTimeCheckerTunnel",
    },
    // Mobile browsers (updated for better compatibility)
    {
      platformName: "Android",
      browserName: "Chrome",
      platformVersion: "11",
      deviceName: "Galaxy S20",
      name: "Date Time Checker - Android Chrome",
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
      tunnel: false, // No tunnel needed for public URL
    },
    {
      platformName: "iOS",
      browserName: "Safari",
      platformVersion: "14",
      deviceName: "iPhone 12",
      name: "Date Time Checker - iOS Safari", 
      build: "Date Time Checker Build 1.0",
      project: "Date Time Checker Project",
      tunnel: false, // No tunnel needed for public URL
    },
  ],
};

module.exports = lambdaTestConfig;
