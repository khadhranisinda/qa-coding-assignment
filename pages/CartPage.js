class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.removeButtons = page.locator('.cart_button');
    this.continueShoppingButton = page.locator('#continue-shopping');
    this.checkoutButton = page.locator('#checkout');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemNames = page.locator('.inventory_item_name');
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async getItemDetails(index) {
    const name = await this.itemNames.nth(index).textContent();
    const priceText = await this.itemPrices.nth(index).textContent();
    const price = parseFloat(priceText.replace('$', ''));
    
    return {
      name: name,
      price: price
    };
  }

  async getAllItemsDetails() {
    const items = [];
    const count = await this.getCartItemsCount();
    
    for (let i = 0; i < count; i++) {
      const details = await this.getItemDetails(i);
      items.push(details);
    }
    
    return items;
  }

  async removeItem(index) {
    await this.removeButtons.nth(index).click();
  }

  async removeAllItems() {
    const count = await this.removeButtons.count();
    for (let i = count - 1; i >= 0; i--) {
      await this.removeButtons.nth(i).click();
    }
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async calculateItemTotal() {
    const items = await this.getAllItemsDetails();
    return items.reduce((sum, item) => sum + item.price, 0);
  }

  async isCheckoutButtonEnabled() {
    return await this.checkoutButton.isEnabled();
  }
}

module.exports = { CartPage };