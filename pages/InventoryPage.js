class InventoryPage {
  constructor(page) {
    this.page = page;
    this.sortDropdown = page.locator('.product_sort_container');
    this.inventoryItems = page.locator('.inventory_item');
    this.addToCartButtons = page.locator('.btn_inventory');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.productPrices = page.locator('.inventory_item_price');
  }

  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
    await this.page.waitForTimeout(500);
  }

  async addItemToCart(index) {
    const addButton = this.addToCartButtons.nth(index);
    await addButton.click();
  }

  async addMultipleItemsToCart(indices) {
    for (const index of indices) {
      await this.addItemToCart(index);
    }
  }

  async getCartBadgeCount() {
    const badge = await this.cartBadge.textContent();
    return parseInt(badge);
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async getItemPrice(index) {
    const priceText = await this.productPrices.nth(index).textContent();
    return parseFloat(priceText.replace('$', ''));
  }

  async getItemName(index) {
    const itemName = await this.page.locator('.inventory_item_name').nth(index).textContent();
    return itemName;
  }

  async getAllItemPrices() {
    const prices = [];
    const count = await this.productPrices.count();
    for (let i = 0; i < count; i++) {
      const priceText = await this.productPrices.nth(i).textContent();
      prices.push(parseFloat(priceText.replace('$', '')));
    }
    return prices;
  }

  async isOnInventoryPage() {
    return await this.page.url().includes('/inventory.html');
  }
}

module.exports = { InventoryPage };