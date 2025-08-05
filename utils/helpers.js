function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function calculateTax(itemTotal, taxRate = 0.08) {
  return Math.round(itemTotal * taxRate * 100) / 100;
}

function calculateTotal(itemTotal, tax) {
  return Math.round((itemTotal + tax) * 100) / 100;
}

async function takeScreenshot(page, name) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({ 
    path: `screenshots/${name}_${timestamp}.png`,
    fullPage: true 
  });
}

function roundToTwoDecimals(num) {
  return Math.round(num * 100) / 100;
}

module.exports = {
  formatPrice,
  calculateTax,
  calculateTotal,
  takeScreenshot,
  roundToTwoDecimals
};