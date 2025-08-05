class CheckoutOverviewPage {
  constructor(page) {
    this.page = page;
    this.finishButton = page.locator("#finish");
    this.cancelButton = page.locator("#cancel");
    this.itemTotal = page.locator(".summary_subtotal_label");
    this.tax = page.locator(".summary_tax_label");
    this.total = page.locator(".summary_total_label");
    this.cartItems = page.locator(".cart_item");
    this.itemPrices = page.locator(".inventory_item_price");
  }

  async getItemTotal() {
    const text = await this.itemTotal.textContent();
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getTax() {
    const text = await this.tax.textContent();
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getTotal() {
    const text = await this.total.textContent();
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async getAllItemPrices() {
    const prices = [];
    const count = await this.itemPrices.count();

    for (let i = 0; i < count; i++) {
      const priceText = await this.itemPrices.nth(i).textContent();
      prices.push(parseFloat(priceText.replace("$", "")));
    }

    return prices;
  }

  async calculateExpectedTax(itemTotal, taxRate = 0.08) {
    return Math.round(itemTotal * taxRate * 100) / 100;
  }

  async verifyCalculations(expectedTaxRate = 0.08) {
    const itemTotal = await this.getItemTotal();
    const tax = await this.getTax();
    const total = await this.getTotal();

    const expectedTax = this.calculateExpectedTax(itemTotal, expectedTaxRate);
    const expectedTotal = Math.round((itemTotal + expectedTax) * 100) / 100;

    return {
      itemTotal: itemTotal,
      actualTax: tax,
      expectedTax: expectedTax,
      actualTotal: total,
      expectedTotal: expectedTotal,
      taxCorrect: Math.abs(tax - expectedTax) < 0.01,
      totalCorrect: Math.abs(total - expectedTotal) < 0.01,
    };
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async cancelCheckout() {
    await this.cancelButton.click();
  }

  async isOnCheckoutOverviewPage() {
    return await this.page.url().includes("/checkout-step-two.html");
  }
}

module.exports = { CheckoutOverviewPage };
