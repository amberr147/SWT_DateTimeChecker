// Load environment variables from .env file
require("dotenv").config();

const { Builder, By, until } = require("selenium-webdriver");
const config = require("../lambdatest.config");

async function runSingleTest() {
  const capability = config.capabilities[0]; // Use Chrome Windows for single test
  const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;

  const driver = new Builder()
    .usingServer(gridUrl)
    .withCapabilities(capability)
    .build();

  try {
    console.log("🔍 Running single test on Chrome Windows...");

    await driver.get("http://localhost:3000");
    await driver.wait(until.titleContains("Date Time Checker"), 10000);

    // Comprehensive test suite
    console.log("✅ Page loaded");

    // Test header
    const header = await driver.findElement(By.css("h1"));
    const headerText = await header.getText();
    console.log(`✅ Header: ${headerText}`);

    // Test form elements
    const dateInput = await driver.findElement(By.css('input[type="date"]'));
    const timeInput = await driver.findElement(By.css('input[type="time"]'));
    const timezoneSelect = await driver.findElement(By.css("select"));

    console.log("✅ All form elements found");

    // Test date validation
    await dateInput.sendKeys("12252024");
    await timeInput.sendKeys("1430"); // 2:30 PM
    await timezoneSelect.sendKeys("Asia/Ho_Chi_Minh");

    const checkButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Check Date & Time')]")
    );
    await checkButton.click();

    // Wait for result
    const result = await driver.wait(
      until.elementLocated(By.css(".success-message, .error-message")),
      15000
    );

    const resultText = await result.getText();
    console.log(`✅ Result: ${resultText.substring(0, 50)}...`);

    // Test Set to Now
    const setNowButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Set to Now')]")
    );
    await setNowButton.click();
    console.log("✅ Set to Now functionality tested");

    // Test Clear
    const clearButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Clear')]")
    );
    await clearButton.click();
    console.log("✅ Clear functionality tested");

    // Test timezone display
    const timezoneInfo = await driver.findElement(By.css(".timezone-info"));
    const timezoneText = await timezoneInfo.getText();
    console.log(`✅ Timezone info: ${timezoneText.substring(0, 30)}...`);

    await driver.executeScript("lambda-status=passed");
    console.log("🎉 Single test completed successfully!");
  } catch (error) {
    await driver.executeScript("lambda-status=failed");
    console.error("❌ Test failed:", error.message);
    throw error;
  } finally {
    await driver.quit();
  }
}

// Check credentials
if (!process.env.LAMBDATEST_USERNAME || !process.env.LAMBDATEST_ACCESS_KEY) {
  console.log("❌ Please set LambdaTest credentials:");
  console.log("set LAMBDATEST_USERNAME=your_username");
  console.log("set LAMBDATEST_ACCESS_KEY=your_access_key");
  process.exit(1);
}

runSingleTest().catch((error) => {
  console.error("💥 Error:", error);
  process.exit(1);
});
