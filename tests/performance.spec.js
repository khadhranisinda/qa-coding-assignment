const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const checkoutData = require('../test-data/checkoutData.json');

test.describe('Performance Tests', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
  });

  test('Page load performance metrics', async ({ page }) => {
    const navigationStart = Date.now();
    await loginPage.goto();
    const loginPageLoadTime = Date.now() - navigationStart;
    
    expect(loginPageLoadTime).toBeLessThan(2000);
    
    await loginPage.login(checkoutData.validUser.username, checkoutData.validUser.password);
    
    const inventoryNavigationStart = Date.now();
    await page.waitForURL(/.*inventory.html/);
    const inventoryPageLoadTime = Date.now() - inventoryNavigationStart;
    
    expect(inventoryPageLoadTime).toBeLessThan(3000);
    
    const cartNavigationStart = Date.now();
    await inventoryPage.goToCart();
    const cartPageLoadTime = Date.now() - cartNavigationStart;
    
    expect(cartPageLoadTime).toBeLessThan(2000);
  });

  test('Response time for adding items to cart', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(checkoutData.validUser.username, checkoutData.validUser.password);
    
    const addToCartStart = Date.now();
    await inventoryPage.addItemToCart(0);
    const addToCartTime = Date.now() - addToCartStart;
    
    expect(addToCartTime).toBeLessThan(1000);
    
    const cartBadge = await inventoryPage.getCartBadgeCount();
    expect(cartBadge).toBe(1);
  });

  test('Bulk operations performance', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(checkoutData.validUser.username, checkoutData.validUser.password);
    
    const bulkAddStart = Date.now();
    
    for (let i = 0; i < 6; i++) {
      await inventoryPage.addItemToCart(i);
    }
    
    const bulkAddTime = Date.now() - bulkAddStart;
    
    expect(bulkAddTime).toBeLessThan(5000);
    
    const cartBadge = await inventoryPage.getCartBadgeCount();
    expect(cartBadge).toBe(6);
  });

  test('Sort functionality performance', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(checkoutData.validUser.username, checkoutData.validUser.password);
    
    const sortOptions = Object.values(checkoutData.sortOptions);
    
    for (const option of sortOptions) {
      const sortStart = Date.now();
      await inventoryPage.sortProducts(option);
      const sortTime = Date.now() - sortStart;
      
      expect(sortTime).toBeLessThan(1500);
    }
  });
});