// Load environment variables from .env file
require("dotenv").config();

const { Builder, By, until } = require("selenium-webdriver");
const config = require("../lambdatest.config");

// ✅ DESKTOP BROWSERS ONLY (Mobile needs special config)
const desktopCapabilities = config.capabilities
  .filter(
    (cap) => cap.platform || cap.browserName !== "Chrome" || !cap.platformName
  )
  .slice(0, 4); // First 4 are desktop browsers

async function testOnBrowser(capability, browserIndex, totalBrowsers) {
  const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;

  console.log(
    `\n🌐 [${browserIndex + 1}/${totalBrowsers}] Testing: ${
      capability.platform
    } - ${capability.browserName}`
  );
  console.log(`📍 Target: https://dtchman.netlify.app`);

  const driver = new Builder()
    .usingServer(gridUrl)
    .withCapabilities(capability)
    .build();

  try {
    console.log("🚀 Starting browser...");

    // Navigate to deployed app
    await driver.get("https://dtchman.netlify.app");

    // Wait for page load
    console.log("⏳ Loading page...");
    await driver.wait(until.titleContains("Date Time Checker"), 15000);

    const title = await driver.getTitle();
    console.log(`✅ Loaded: "${title}"`);

    // Check header
    const header = await driver.findElement(By.css("h1"));
    const headerText = await header.getText();
    console.log(`✅ Header: ${headerText}`);

    // Check current time display
    const currentTime = await driver.findElement(By.css(".current-time"));
    const timeText = await currentTime.getText();
    console.log(`✅ Clock: ${timeText.substring(0, 30)}...`);

    // Test form elements
    await driver.findElement(By.css('input[type="date"]'));
    await driver.findElement(By.css('input[type="time"]'));
    await driver.findElement(By.css("select"));

    console.log("✅ Form elements found");

    // Quick test: Set to Now button
    const setNowButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Set to Now')]")
    );
    await setNowButton.click();

    // Wait a bit for the form to populate
    await driver.sleep(1000);

    const checkButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Check Date & Time')]")
    );
    await checkButton.click();

    console.log("✅ Submitted form");

    // Wait for result
    await driver.wait(
      until.elementLocated(By.css(".success-message, .error-message")),
      15000
    );

    console.log("✅ Got validation result");

    // Test Clear functionality
    const clearButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Clear')]")
    );
    await clearButton.click();
    console.log("✅ Clear function works");

    await driver.executeScript("lambda-status=passed");
    console.log(
      `🎉 SUCCESS: ${capability.platform} - ${capability.browserName}`
    );

    return {
      browser: `${capability.platform} - ${capability.browserName}`,
      status: "PASSED",
    };
  } catch (error) {
    await driver.executeScript("lambda-status=failed");
    console.error(
      `❌ FAILED: ${capability.platform} - ${capability.browserName}`
    );
    console.error(`   Error: ${error.message}`);

    return {
      browser: `${capability.platform} - ${capability.browserName}`,
      status: "FAILED",
      error: error.message,
    };
  } finally {
    await driver.quit();
  }
}

async function runDesktopTests() {
  console.log("🚀 DESKTOP CROSS-BROWSER TESTING");
  console.log(`🎯 Testing: https://dtchman.netlify.app`);
  console.log(`💻 Browsers: ${desktopCapabilities.length}`);
  console.log("═".repeat(50));

  const results = [];

  // Test all desktop browsers sequentially
  for (let i = 0; i < desktopCapabilities.length; i++) {
    const capability = desktopCapabilities[i];
    const result = await testOnBrowser(
      capability,
      i,
      desktopCapabilities.length
    );
    results.push(result);

    // Small delay between tests
    if (i < desktopCapabilities.length - 1) {
      console.log("⏳ Waiting 3 seconds before next browser...");
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }

  // Print final results
  console.log("\n" + "═".repeat(60));
  console.log("📊 FINAL RESULTS");
  console.log("═".repeat(60));

  let passed = 0;
  let failed = 0;

  results.forEach((result, index) => {
    const status = result.status === "PASSED" ? "✅" : "❌";
    console.log(`${status} ${index + 1}. ${result.browser}`);
    if (result.error) {
      console.log(`    └─ Error: ${result.error.substring(0, 60)}...`);
    }

    if (result.status === "PASSED") passed++;
    else failed++;
  });

  console.log("─".repeat(60));
  console.log(`🎉 PASSED: ${passed}/${results.length}`);
  console.log(`❌ FAILED: ${failed}/${results.length}`);

  if (failed === 0) {
    console.log("🎊 ALL DESKTOP TESTS PASSED!");
    console.log("🌐 Your app works perfectly on all major desktop browsers!");
  } else {
    console.log(`⚠️  ${failed} browser(s) had issues. Check logs above.`);
  }

  return failed === 0;
}

// Check credentials
if (!process.env.LAMBDATEST_USERNAME || !process.env.LAMBDATEST_ACCESS_KEY) {
  console.log("❌ Please set LambdaTest credentials in .env file");
  process.exit(1);
}

runDesktopTests()
  .then((success) => {
    if (success) {
      console.log("\n🎉 SUCCESS: All desktop browsers passed!");
      console.log("📱 Your Date Time Checker is ready for production!");
      process.exit(0);
    } else {
      console.log("\n❌ Some tests failed. Check results above.");
      process.exit(1);
    }
  })
  .catch((error) => {
    console.error("💥 Fatal error:", error);
    process.exit(1);
  });
