// Load environment variables from .env file
require('dotenv').config();

const { Builder, By, until } = require("selenium-webdriver");
const config = require("../lambdatest.config");

async function testWithCustomUrl(testUrl) {
  const capability = config.capabilities[0];
  const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;
  
  console.log('🌐 Testing with Custom URL');
  console.log(`Target URL: ${testUrl}`);
  console.log(`Capability: ${capability.name}`);
  
  const driver = new Builder()
    .usingServer(gridUrl)
    .withCapabilities(capability)
    .build();

  try {
    console.log('🚀 Starting browser...');
    
    // Navigate to custom URL
    console.log(`📍 Navigating to ${testUrl}...`);
    await driver.get(testUrl);
    
    // Wait for page load
    console.log('⏳ Waiting for page to load...');
    await driver.wait(until.titleContains('Date Time Checker'), 10000);
    
    const title = await driver.getTitle();
    console.log(`✅ Page loaded! Title: "${title}"`);
    
    // Test basic functionality
    console.log('🧪 Testing form elements...');
    
    const dateInput = await driver.findElement(By.css('input[type="date"]'));
    const timeInput = await driver.findElement(By.css('input[type="time"]'));
    const timezoneSelect = await driver.findElement(By.css('select'));
    
    console.log('✅ All form elements found');
    
    // Test date validation
    await dateInput.sendKeys('12252024');
    await timeInput.sendKeys('1430');
    await timezoneSelect.sendKeys('Asia/Ho_Chi_Minh');
    
    const checkButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Check Date & Time')]")
    );
    await checkButton.click();
    
    console.log('✅ Form submitted');
    
    // Wait for result
    const result = await driver.wait(
      until.elementLocated(By.css('.success-message, .error-message')), 
      15000
    );
    
    const resultText = await result.getText();
    console.log(`✅ Result: ${resultText.substring(0, 50)}...`);
    
    await driver.executeScript('lambda-status=passed');
    console.log('🎉 Test completed successfully!');
    
    return true;
    
  } catch (error) {
    await driver.executeScript('lambda-status=failed');
    console.error('❌ Test failed:', error.message);
    
    // Debug info
    try {
      const currentUrl = await driver.getCurrentUrl();
      const currentTitle = await driver.getTitle();
      console.log(`Final URL: ${currentUrl}`);
      console.log(`Final Title: "${currentTitle}"`);
    } catch (debugError) {
      console.log('Could not get debug info');
    }
    
    return false;
  } finally {
    await driver.quit();
  }
}

// Get URL from command line argument or use default
const testUrl = process.argv[2] || 'http://localhost:3000';

console.log('🎯 Custom URL Test');
console.log('Usage: npm run test:url [URL]');
console.log('Example: npm run test:url https://abc123.ngrok.io');
console.log('');

testWithCustomUrl(testUrl).then(success => {
  if (success) {
    console.log('🎉 SUCCESS: Test passed!');
    process.exit(0);
  } else {
    console.log('❌ FAILED: Test failed');
    process.exit(1);
  }
}).catch(error => {
  console.error('💥 Fatal error:', error);
  process.exit(1);
});