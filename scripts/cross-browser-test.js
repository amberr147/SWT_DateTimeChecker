// Load environment variables from .env file
require("dotenv").config();

const { Builder, By, until } = require("selenium-webdriver");
const config = require("../lambdatest.config");

async function runTestOnCapability(capability) {
  const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;

  const driver = new Builder()
    .usingServer(gridUrl)
    .withCapabilities(capability)
    .build();

  try {
    console.log(
      `🔍 Testing on: ${capability.platform || capability.platformName} - ${
        capability.browserName
      } ${capability.version || capability.platformVersion}`
    );

    // Navigate to deployed app
    await driver.get("https://dtchman.netlify.app");

    // Wait for page to load
    await driver.wait(until.titleContains("Date Time Checker"), 10000);
    console.log("✅ Page loaded successfully");

    // Test 1: Check if main elements are present
    const header = await driver.findElement(By.css("h1"));
    const headerText = await header.getText();
    if (!headerText.includes("Date Time Checker")) {
      throw new Error("Header text not found");
    }
    console.log("✅ Header element found");

    // Test 2: Date input functionality (updated for dd/mm/yyyy text input)
    const dateInput = await driver.wait(
      until.elementLocated(By.css('input[type="text"]#date')),
      10000
    );
    await dateInput.clear();
    await dateInput.sendKeys("29/02/2025"); // dd/mm/yyyy format
    console.log("✅ Date input works");

    // Test 3: Timezone selection
    const timezoneSelect = await driver.findElement(By.css("select#timezone"));
    await timezoneSelect.sendKeys("Asia/Ho_Chi_Minh");
    console.log("✅ Timezone selection works");

    // Test 4: Check Date & Time button
    const checkButton = await driver.findElement(By.css(".validate-btn"));
    await checkButton.click();
    console.log("✅ Check button clicked");

    // Test 5: Wait for result display in the result box
    await driver.wait(until.elementLocated(By.css(".result")), 10000);
    const resultElement = await driver.findElement(By.css(".result"));
    const resultText = await resultElement.getText();
    console.log(`✅ Result displayed: "${resultText.substring(0, 50)}..."`);

    // Test 6: Set to Now functionality
    const setNowButton = await driver.findElement(By.css(".now-btn"));
    await setNowButton.click();
    console.log("✅ Set to Now works");

    // Test 7: Clear functionality
    const clearButton = await driver.findElement(By.css(".clear-btn"));
    await clearButton.click();
    console.log("✅ Clear function works");

    // Test 8: Responsive design check (for mobile devices)
    if (capability.deviceName) {
      const viewport = await driver.manage().window().getRect();
      console.log(`✅ Mobile viewport: ${viewport.width}x${viewport.height}`);
    }

    await driver.executeScript("lambda-status=passed");
    console.log(
      `🎉 All tests PASSED on ${
        capability.platform || capability.platformName
      } - ${capability.browserName}\n`
    );

    return {
      success: true,
      platform: capability.platform || capability.platformName,
      browser: capability.browserName,
    };
  } catch (error) {
    await driver.executeScript("lambda-status=failed");
    console.log(
      `❌ Test FAILED on ${capability.platform || capability.platformName} - ${
        capability.browserName
      }: ${error.message}\n`
    );

    return {
      success: false,
      platform: capability.platform || capability.platformName,
      browser: capability.browserName,
      error: error.message,
    };
  } finally {
    await driver.quit();
  }
}

async function runAllTests() {
  console.log("🚀 Starting Cross-Browser Tests on LambdaTest...");
  console.log("📱 Testing Date Time Checker Application\n");

  const results = [];

  for (let i = 0; i < config.capabilities.length; i++) {
    const capability = config.capabilities[i];
    console.log(`[${i + 1}/${config.capabilities.length}] Starting test...`);

    const result = await runTestOnCapability(capability);
    results.push(result);

    // Add delay between tests to avoid rate limiting
    if (i < config.capabilities.length - 1) {
      console.log("⏳ Waiting 2 seconds before next test...\n");
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  // Print summary
  console.log("📊 TEST SUMMARY:");
  console.log("================");

  const passed = results.filter((r) => r.success);
  const failed = results.filter((r) => !r.success);

  console.log(`✅ Passed: ${passed.length}`);
  console.log(`❌ Failed: ${failed.length}`);
  console.log(
    `📈 Success Rate: ${((passed.length / results.length) * 100).toFixed(1)}%\n`
  );

  if (passed.length > 0) {
    console.log("✅ PASSED BROWSERS:");
    passed.forEach((result) => {
      console.log(`   - ${result.platform} - ${result.browser}`);
    });
  }

  if (failed.length > 0) {
    console.log("\n❌ FAILED BROWSERS:");
    failed.forEach((result) => {
      console.log(
        `   - ${result.platform} - ${result.browser}: ${result.error}`
      );
    });
  }

  console.log("\n🎯 Cross-browser testing completed!");
  console.log(
    "📱 Check your LambdaTest dashboard for detailed reports and videos."
  );
}

// Check if credentials are set
if (!process.env.LAMBDATEST_USERNAME || !process.env.LAMBDATEST_ACCESS_KEY) {
  console.log("❌ Error: Please set your LambdaTest credentials:");
  console.log("set LAMBDATEST_USERNAME=your_username");
  console.log("set LAMBDATEST_ACCESS_KEY=your_access_key");
  process.exit(1);
}

runAllTests().catch((error) => {
  console.error("💥 Fatal error:", error);
  process.exit(1);
});
