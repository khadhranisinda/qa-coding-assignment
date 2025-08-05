const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const checkoutData = require('../test-data/checkoutData.json');

test.describe('Login Functionality', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Successful login with valid credentials', async ({ page }) => {
    await loginPage.login(
      checkoutData.validUser.username,
      checkoutData.validUser.password
    );
    
    await expect(page).toHaveURL(/.*inventory.html/);
    
    const inventoryTitle = page.locator('.title');
    await expect(inventoryTitle).toHaveText('Products');
  });

  test('Failed login with invalid credentials', async ({ page }) => {
    await loginPage.login(
      checkoutData.invalidUsers[0].username,
      checkoutData.invalidUsers[0].password
    );
    
    const errorVisible = await loginPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username and password do not match');
    
    await expect(page).toHaveURL(/^https:\/\/www\.saucedemo\.com\/$/);
  });

  test('Login with empty username', async ({ page }) => {
    await loginPage.login('', checkoutData.validUser.password);
    
    const errorVisible = await loginPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username is required');
  });

  test('Login with empty password', async ({ page }) => {
    await loginPage.login(checkoutData.validUser.username, '');
    
    const errorVisible = await loginPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Password is required');
  });

  test('Login with both fields empty', async ({ page }) => {
    await loginPage.login('', '');
    
    const errorVisible = await loginPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username is required');
  });
});