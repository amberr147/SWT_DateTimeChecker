// Load environment variables from .env file
require('dotenv').config();

const { Builder, By, until } = require("selenium-webdriver");
const config = require("../lambdatest.config");

async function simpleTest() {
  const capability = config.capabilities[0];
  const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;
  
  console.log('🔍 Debug Info:');
  console.log(`Username: ${config.user}`);
  console.log(`Access Key: ${config.key ? config.key.substring(0, 20) + '...' : 'NOT SET'}`);
  console.log(`Grid URL: ${gridUrl}`);
  console.log(`Target URL: http://localhost:3000`);
  
  const driver = new Builder()
    .usingServer(gridUrl)
    .withCapabilities(capability)
    .build();

  try {
    console.log('🚀 Starting simple test...');
    
    // Navigate to Google first to test connection
    await driver.get('https://www.google.com');
    const googleTitle = await driver.getTitle();
    console.log(`✅ Google title: ${googleTitle}`);
    
    // Now try localhost
    console.log('🔍 Trying localhost...');
    await driver.get('http://localhost:3000');
    
    // Wait a bit and get current URL and title
    await new Promise(resolve => setTimeout(resolve, 3000));
    const currentUrl = await driver.getCurrentUrl();
    const currentTitle = await driver.getTitle();
    
    console.log(`Current URL: ${currentUrl}`);
    console.log(`Current Title: ${currentTitle}`);
    
    // Get page source to debug
    const pageSource = await driver.getPageSource();
    console.log(`Page source length: ${pageSource.length}`);
    console.log(`Page source preview: ${pageSource.substring(0, 200)}...`);
    
    await driver.executeScript('lambda-status=passed');
    console.log('🎉 Debug test completed!');
    
  } catch (error) {
    await driver.executeScript('lambda-status=failed');
    console.error('❌ Debug test failed:', error.message);
  } finally {
    await driver.quit();
  }
}

simpleTest().catch(console.error);