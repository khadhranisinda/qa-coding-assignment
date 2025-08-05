const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { InventoryPage } = require("../pages/InventoryPage");
const { CartPage } = require("../pages/CartPage");
const { CheckoutInfoPage } = require("../pages/CheckoutInfoPage");
const { CheckoutOverviewPage } = require("../pages/CheckoutOverviewPage");
const { CheckoutCompletePage } = require("../pages/CheckoutCompletePage");
const checkoutData = require("../test-data/checkoutData.json");

test.describe("E-commerce Checkout Flow", () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutInfoPage;
  let checkoutOverviewPage;
  let checkoutCompletePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutInfoPage = new CheckoutInfoPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    checkoutCompletePage = new CheckoutCompletePage(page);

    await loginPage.goto();
    await loginPage.login(
      checkoutData.validUser.username,
      checkoutData.validUser.password
    );
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test("Complete checkout with multiple items - Happy Path", async ({
    page,
  }) => {
    await inventoryPage.sortProducts(checkoutData.sortOptions.lowToHigh);

    const firstItemPrice = await inventoryPage.getItemPrice(0);
    const firstItemName = await inventoryPage.getItemName(0);
    await inventoryPage.addItemToCart(0);

    const secondItemPrice = await inventoryPage.getItemPrice(1);
    const secondItemName = await inventoryPage.getItemName(1);
    await inventoryPage.addItemToCart(1);

    const cartCount = await inventoryPage.getCartBadgeCount();
    expect(cartCount).toBe(2);

    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);

    const cartItems = await cartPage.getAllItemsDetails();
    expect(cartItems).toHaveLength(2);

    const expectedItemTotal = firstItemPrice + secondItemPrice;

    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);

    await checkoutInfoPage.fillAndContinue(checkoutData.checkoutInfo.valid);
    await expect(page).toHaveURL(/.*checkout-step-two.html/);

    const calculations = await checkoutOverviewPage.verifyCalculations(
      checkoutData.taxRate
    );

    const displayedItemTotal = await checkoutOverviewPage.getItemTotal();
    expect(displayedItemTotal).toBeCloseTo(expectedItemTotal, 2);

    await checkoutOverviewPage.finishCheckout();
    await expect(page).toHaveURL(/.*checkout-complete.html/);

    const completeHeader = await checkoutCompletePage.getCompleteHeader();
    expect(completeHeader).toBe(checkoutData.expectedMessages.checkoutComplete);

    const isSuccessful = await checkoutCompletePage.isOrderSuccessful();
    expect(isSuccessful).toBe(true);

    await checkoutCompletePage.clickBackHome();
    await expect(page).toHaveURL(/.*inventory.html/);

    const finalCartBadge = await page.locator(".shopping_cart_badge");
    await expect(finalCartBadge).not.toBeVisible();
  });

  test("Checkout with required field validation", async ({ page }) => {
    await inventoryPage.addItemToCart(0);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutInfoPage.fillCheckoutInfo("", "Doe", "12345");
    await checkoutInfoPage.clickContinue();

    let errorVisible = await checkoutInfoPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    let errorMessage = await checkoutInfoPage.getErrorMessage();
    expect(errorMessage).toBe(
      checkoutData.checkoutInfo.missingFirstName.expectedError
    );

    await checkoutInfoPage.fillCheckoutInfo("John", "", "12345");
    await checkoutInfoPage.clickContinue();

    errorVisible = await checkoutInfoPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    errorMessage = await checkoutInfoPage.getErrorMessage();
    expect(errorMessage).toBe(
      checkoutData.checkoutInfo.missingLastName.expectedError
    );

    await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "");
    await checkoutInfoPage.clickContinue();

    errorVisible = await checkoutInfoPage.isErrorMessageVisible();
    expect(errorVisible).toBe(true);
    errorMessage = await checkoutInfoPage.getErrorMessage();
    expect(errorMessage).toBe(
      checkoutData.checkoutInfo.missingPostalCode.expectedError
    );
  });

  test("Tax calculation accuracy", async ({ page }) => {
    await inventoryPage.sortProducts(checkoutData.sortOptions.lowToHigh);

    const prices = [];
    for (let i = 0; i < 3; i++) {
      const price = await inventoryPage.getItemPrice(i);
      prices.push(price);
      await inventoryPage.addItemToCart(i);
    }

    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutInfoPage.fillAndContinue(checkoutData.checkoutInfo.valid);

    const expectedItemTotal = prices.reduce((sum, price) => sum + price, 0);
    const expectedTax =
      Math.round(expectedItemTotal * checkoutData.taxRate * 100) / 100;
    const expectedTotal =
      Math.round((expectedItemTotal + expectedTax) * 100) / 100;

    const itemTotal = await checkoutOverviewPage.getItemTotal();
    const tax = await checkoutOverviewPage.getTax();
    const total = await checkoutOverviewPage.getTotal();

    expect(itemTotal).toBeCloseTo(expectedItemTotal, 2);
    expect(tax).toBeCloseTo(expectedTax, 2);
    expect(total).toBeCloseTo(expectedTotal, 2);
  });

  test("Sort products and verify prices remain consistent", async ({
    page,
  }) => {
    await inventoryPage.sortProducts(checkoutData.sortOptions.highToLow);
    const highToLowFirstPrice = await inventoryPage.getItemPrice(0);
    await inventoryPage.addItemToCart(0);

    await inventoryPage.sortProducts(checkoutData.sortOptions.aToZ);
    const aToZFirstPrice = await inventoryPage.getItemPrice(0);
    await inventoryPage.addItemToCart(0);

    await inventoryPage.goToCart();
    const cartItems = await cartPage.getAllItemsDetails();

    const cartPrices = cartItems.map((item) => item.price);
    expect(cartPrices).toContain(highToLowFirstPrice);
  });

  test("Cancel checkout and verify cart persistence", async ({ page }) => {
    await inventoryPage.addItemToCart(0);
    await inventoryPage.addItemToCart(1);

    const initialCartCount = await inventoryPage.getCartBadgeCount();
    expect(initialCartCount).toBe(2);

    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutInfoPage.fillCheckoutInfo("John", "Doe", "12345");
    await checkoutInfoPage.clickCancel();

    await expect(page).toHaveURL(/.*cart.html/);

    const cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(2);
  });

  test("Remove items from cart", async ({ page }) => {
    await inventoryPage.addItemToCart(0);
    await inventoryPage.addItemToCart(1);
    await inventoryPage.addItemToCart(2);

    await inventoryPage.goToCart();

    let cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(3);

    await cartPage.removeItem(0);

    cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(2);
  });

  test("Checkout with special characters in user info", async ({ page }) => {
    await inventoryPage.addItemToCart(0);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutInfoPage.fillAndContinue(
      checkoutData.checkoutInfo.withSpecialChars
    );

    await expect(page).toHaveURL(/.*checkout-step-two.html/);

    await checkoutOverviewPage.finishCheckout();

    const isSuccessful = await checkoutCompletePage.isOrderSuccessful();
    expect(isSuccessful).toBe(true);
  });

  test("Single item checkout", async ({ page }) => {
    await inventoryPage.sortProducts(checkoutData.sortOptions.lowToHigh);

    const itemPrice = await inventoryPage.getItemPrice(0);
    await inventoryPage.addItemToCart(0);

    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutInfoPage.fillAndContinue(checkoutData.checkoutInfo.valid);

    const itemTotal = await checkoutOverviewPage.getItemTotal();
    expect(itemTotal).toBe(itemPrice);

    const calculations = await checkoutOverviewPage.verifyCalculations(
      checkoutData.taxRate
    );
  });
});
