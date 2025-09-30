// Load environment variables from .env file
require('dotenv').config();

const { Builder, By, until } = require("selenium-webdriver");
const config = require("../lambdatest.config");

async function simpleDebugTest() {
  const capability = config.capabilities[0];
  const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;
  
  console.log('🔍 Simple Debug Test with Tunnel');
  console.log(`Username: ${config.user}`);
  console.log(`Capability: ${capability.name}`);
  
  const driver = new Builder()
    .usingServer(gridUrl)
    .withCapabilities(capability)
    .build();

  try {
    console.log('🚀 Starting browser...');
    
    // Navigate to localhost
    console.log('📍 Navigating to localhost:3000...');
    await driver.get('http://localhost:3000');
    
    // Wait longer and log progress
    console.log('⏳ Waiting for page to load (30 seconds)...');
    
    let pageLoaded = false;
    let attempts = 0;
    const maxAttempts = 30;
    
    while (!pageLoaded && attempts < maxAttempts) {
      try {
        attempts++;
        console.log(`📋 Attempt ${attempts}/${maxAttempts}`);
        
        // Get current URL and title
        const currentUrl = await driver.getCurrentUrl();
        const currentTitle = await driver.getTitle();
        
        console.log(`   URL: ${currentUrl}`);
        console.log(`   Title: "${currentTitle}"`);
        
        // Check if page has loaded properly
        if (currentTitle && (currentTitle.includes('Date Time Checker') || currentTitle.includes('React App'))) {
          pageLoaded = true;
          console.log('✅ Page loaded successfully!');
          break;
        }
        
        // Check if there are any elements on the page
        const elements = await driver.findElements(By.css('*'));
        console.log(`   Elements found: ${elements.length}`);
        
        if (elements.length > 10) {
          // Try to find our specific elements
          try {
            const header = await driver.findElement(By.css('h1'));
            const headerText = await header.getText();
            console.log(`   Found header: "${headerText}"`);
            
            if (headerText.includes('Date Time Checker')) {
              pageLoaded = true;
              console.log('✅ Found our app header!');
              break;
            }
          } catch (e) {
            console.log('   No h1 header found yet');
          }
        }
        
        // Wait 1 second before next attempt
        await new Promise(resolve => setTimeout(resolve, 1000));
        
      } catch (error) {
        console.log(`   Error on attempt ${attempts}: ${error.message}`);
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
    
    if (!pageLoaded) {
      // Get page source for debugging
      const pageSource = await driver.getPageSource();
      console.log('❌ Page failed to load properly');
      console.log(`Page source (first 500 chars): ${pageSource.substring(0, 500)}`);
      throw new Error('Page did not load within timeout');
    }
    
    // If we get here, page loaded successfully
    console.log('🎯 Testing basic functionality...');
    
    // Try to find form elements
    try {
      const dateInput = await driver.findElement(By.css('input[type="date"]'));
      console.log('✅ Date input found');
      
      const buttons = await driver.findElements(By.css('button'));
      console.log(`✅ Found ${buttons.length} buttons`);
      
      const selects = await driver.findElements(By.css('select'));
      console.log(`✅ Found ${selects.length} select elements`);
      
    } catch (error) {
      console.log(`❌ Form elements not found: ${error.message}`);
    }
    
    await driver.executeScript('lambda-status=passed');
    console.log('🎉 Debug test completed successfully!');
    
  } catch (error) {
    await driver.executeScript('lambda-status=failed');
    console.error('❌ Debug test failed:', error.message);
    
    // Try to get more debugging info
    try {
      const currentUrl = await driver.getCurrentUrl();
      const currentTitle = await driver.getTitle();
      const pageSource = await driver.getPageSource();
      
      console.log('🔍 Final debug info:');
      console.log(`   Final URL: ${currentUrl}`);
      console.log(`   Final Title: "${currentTitle}"`);
      console.log(`   Page source length: ${pageSource.length}`);
      console.log(`   Page source preview: ${pageSource.substring(0, 300)}`);
    } catch (debugError) {
      console.log('❌ Could not get debug info:', debugError.message);
    }
    
  } finally {
    await driver.quit();
  }
}

// Check if credentials are set
if (!process.env.LAMBDATEST_USERNAME || !process.env.LAMBDATEST_ACCESS_KEY) {
  console.log('❌ Please set LambdaTest credentials in .env file');
  process.exit(1);
}

console.log('🎯 Starting Simple Debug Test...');
simpleDebugTest().catch(error => {
  console.error('💥 Fatal error:', error);
  process.exit(1);
});