class CheckoutCompletePage {
  constructor(page) {
    this.page = page;
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('#back-to-products');
    this.ponyExpressImage = page.locator('.pony_express');
  }

  async getCompleteHeader() {
    return await this.completeHeader.textContent();
  }

  async getCompleteText() {
    return await this.completeText.textContent();
  }

  async clickBackHome() {
    await this.backHomeButton.click();
  }

  async isOrderSuccessful() {
    const headerVisible = await this.completeHeader.isVisible();
    const imageVisible = await this.ponyExpressImage.isVisible();
    return headerVisible && imageVisible;
  }

  async isOnCheckoutCompletePage() {
    return await this.page.url().includes('/checkout-complete.html');
  }
}

module.exports = { CheckoutCompletePage };