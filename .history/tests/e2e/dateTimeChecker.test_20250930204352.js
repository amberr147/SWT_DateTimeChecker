const { Builder, By, until } = require('selenium-webdriver');
const config = require('../../lambdatest.config');

describe('Date Time Checker E2E Tests', () => {
  let driver;
  const appUrl = 'http://localhost:3000'; // Change this to your deployed URL

  beforeEach(async () => {
    const capability = config.capabilities[0]; // Use Chrome Windows for basic tests
    
    const gridUrl = `https://${config.user}:${config.key}@${config.server}/wd/hub`;
    
    driver = new Builder()
      .usingServer(gridUrl)
      .withCapabilities(capability)
      .build();
      
    await driver.get(appUrl);
  });

  afterEach(async () => {
    if (driver) {
      try {
        await driver.executeScript('lambda-status=passed');
      } catch (error) {
        await driver.executeScript('lambda-status=failed');
      }
      await driver.quit();
    }
  });

  test('should load the application correctly', async () => {
    const title = await driver.getTitle();
    expect(title).toBe('Date Time Checker');
    
    const header = await driver.findElement(By.css('h1'));
    const headerText = await header.getText();
    expect(headerText).toContain('Date Time Checker');
  });

  test('should display current time', async () => {
    const currentTimeSection = await driver.findElement(By.css('.current-time'));
    const currentTimeText = await currentTimeSection.getText();
    expect(currentTimeText).toContain('Current Date & Time');
  });

  test('should validate date input successfully', async () => {
    // Wait for date input to be available
    const dateInput = await driver.wait(
      until.elementLocated(By.css('input[type="date"]')), 
      10000
    );
    
    // Clear and set date
    await dateInput.clear();
    await dateInput.sendKeys('12/25/2024'); // MM/DD/YYYY format
    
    // Click check button
    const checkButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Check Date & Time')]")
    );
    await checkButton.click();
    
    // Wait for result
    const result = await driver.wait(
      until.elementLocated(By.css('.success-message, .error-message')), 
      10000
    );
    
    const resultText = await result.getText();
    expect(resultText).toContain('Valid Date & Time');
  });

  test('should handle timezone selection', async () => {
    // Fill date first
    const dateInput = await driver.wait(
      until.elementLocated(By.css('input[type="date"]')), 
      10000
    );
    await dateInput.sendKeys('12/25/2024');
    
    // Select timezone
    const timezoneSelect = await driver.findElement(By.css('select'));
    await timezoneSelect.sendKeys('Asia/Ho_Chi_Minh');
    
    // Verify timezone was selected
    const selectedOption = await timezoneSelect.getAttribute('value');
    expect(selectedOption).toBe('Asia/Ho_Chi_Minh');
    
    // Click check button
    const checkButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Check Date & Time')]")
    );
    await checkButton.click();
    
    // Wait for result
    await driver.wait(
      until.elementLocated(By.css('.success-message')), 
      10000
    );
  });

  test('should use "Set to Now" functionality', async () => {
    // Click "Set to Now" button
    const setNowButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Set to Now')]")
    );
    await setNowButton.click();
    
    // Verify date and time inputs are filled
    const dateInput = await driver.findElement(By.css('input[type="date"]'));
    const timeInput = await driver.findElement(By.css('input[type="time"]'));
    
    const dateValue = await dateInput.getAttribute('value');
    const timeValue = await timeInput.getAttribute('value');
    
    expect(dateValue).not.toBe('');
    expect(timeValue).not.toBe('');
  });

  test('should clear form when clear button is clicked', async () => {
    // First set some values
    const dateInput = await driver.findElement(By.css('input[type="date"]'));
    const timeInput = await driver.findElement(By.css('input[type="time"]'));
    
    await dateInput.sendKeys('12/25/2024');
    await timeInput.sendKeys('12:30');
    
    // Click clear button
    const clearButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Clear')]")
    );
    await clearButton.click();
    
    // Verify inputs are cleared
    const dateValue = await dateInput.getAttribute('value');
    const timeValue = await timeInput.getAttribute('value');
    
    expect(dateValue).toBe('');
    expect(timeValue).toBe('');
  });

  test('should display error for invalid date', async () => {
    // This test requires manual input of invalid date
    // Since date input type has built-in validation, we'll test empty date
    
    const checkButton = await driver.findElement(
      By.xpath("//button[contains(text(), 'Check Date & Time')]")
    );
    await checkButton.click();
    
    // Wait for error message
    const errorMessage = await driver.wait(
      until.elementLocated(By.css('.error-message')), 
      10000
    );
    
    const errorText = await errorMessage.getText();
    expect(errorText).toContain('Please enter a date');
  });
});