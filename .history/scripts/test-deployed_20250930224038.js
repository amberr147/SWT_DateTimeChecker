// Update this URL after deploying to Vercel
const DEPLOYED_URL = 'https://your-app.vercel.app'; // Replace with actual Vercel URL

// Load environment variables from .env file
require('dotenv').config();

const { Builder, By, until } = require("selenium-webdriver");
const config = require("../lambdatest.config");

async function testDeployedApp() {
  // Use deployed URL instead of localhost
  const testUrl = DEPLOYED_URL;
  
  const capability = config.capabilities[0];
  const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;
  
  console.log('🌐 Testing Deployed App on LambdaTest');
  console.log(`Target URL: ${testUrl}`);
  console.log(`Browser: ${capability.name}`);
  
  const driver = new Builder()
    .usingServer(gridUrl)
    .withCapabilities(capability)
    .build();

  try {
    console.log('🚀 Starting browser...');
    
    // Navigate to deployed app
    console.log(`📍 Navigating to ${testUrl}...`);
    await driver.get(testUrl);
    
    // Wait for page load
    console.log('⏳ Waiting for page to load...');
    await driver.wait(until.titleContains('Date Time Checker'), 15000);
    
    const title = await driver.getTitle();
    console.log(`✅ Page loaded! Title: "${title}"`);
    
    // Test header
    const header = await driver.findElement(By.css('h1'));
    const headerText = await header.getText();
    console.log(`✅ Header: ${headerText}`);
    
    // Test form elements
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
    
    // Test Set to Now functionality
    const setNowButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Set to Now')]")
    );
    await setNowButton.click();
    console.log('✅ Set to Now functionality tested');
    
    // Test Clear functionality
    const clearButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Clear')]")
    );
    await clearButton.click();
    console.log('✅ Clear functionality tested');
    
    await driver.executeScript('lambda-status=passed');
    console.log('🎉 Deployed app test completed successfully!');
    
    return true;
    
  } catch (error) {
    await driver.executeScript('lambda-status=failed');
    console.error('❌ Test failed:', error.message);
    
    // Debug info
    try {
      const currentUrl = await driver.getCurrentUrl();
      const currentTitle = await driver.getTitle();
      const pageSource = await driver.getPageSource();
      
      console.log(`Final URL: ${currentUrl}`);
      console.log(`Final Title: "${currentTitle}"`);
      console.log(`Page source preview: ${pageSource.substring(0, 200)}...`);
    } catch (debugError) {
      console.log('Could not get debug info');
    }
    
    return false;
  } finally {
    await driver.quit();
  }
}

// Check if URL is updated
if (DEPLOYED_URL === 'https://your-app.vercel.app') {
  console.log('❌ Please update DEPLOYED_URL with your actual Vercel URL');
  console.log('📝 Edit scripts/test-deployed.js and replace the URL');
  process.exit(1);
}

// Check credentials
if (!process.env.LAMBDATEST_USERNAME || !process.env.LAMBDATEST_ACCESS_KEY) {
  console.log('❌ Please set LambdaTest credentials in .env file');
  process.exit(1);
}

testDeployedApp().then(success => {
  if (success) {
    console.log('🎉 SUCCESS: Deployed app works perfectly!');
    process.exit(0);
  } else {
    console.log('❌ FAILED: Check the logs above');
    process.exit(1);
  }
}).catch(error => {
  console.error('💥 Fatal error:', error);
  process.exit(1);
});