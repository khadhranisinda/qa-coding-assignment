# SauceDemo E-commerce Checkout Test Automation

This project contains automated tests for the SauceDemo e-commerce site checkout flow, written using Playwright Test framework in JavaScript.

## Project Structure

```
├── tests/                    # Test specifications
│   ├── checkout.spec.js     # Main checkout flow tests
│   ├── login.spec.js        # Login functionality tests
│   └── performance.spec.js  # Performance tests
├── pages/                   # Page Object Models
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutInfoPage.js
│   ├── CheckoutOverviewPage.js
│   └── CheckoutCompletePage.js
├── test-data/              # Test data files
│   └── checkoutData.json   # Test data configuration
├── utils/                  # Helper utilities
│   └── helpers.js          # Common helper functions
├── use_cases.md           # Documented use cases
├── test_scenarios.md      # Test scenarios documentation
├── test_data.md           # Test data documentation
├── playwright.config.js    # Playwright configuration
├── package.json           # Project dependencies
└── README.md             # This file
```

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)
- Git (for cloning the repository)

## Installation

### Linux/macOS

1. Clone the repository:
```bash
git clone <repository-url>
cd <repository-name>
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

### Windows

1. Clone the repository:
```cmd
git clone <repository-url>
cd <repository-name>
```

2. Install dependencies:
```cmd
npm install
```

3. Install Playwright browsers:
```cmd
npx playwright install
```

## Running Tests

### Linux/macOS

#### Run all tests
```bash
npm test
```

#### Run tests in headed mode (with browser UI)
```bash
npm run test:headed
```

#### Run tests in debug mode
```bash
npm run test:debug
```

#### Run specific test file
```bash
npx playwright test tests/checkout.spec.js
```

#### Run tests with specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

#### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Windows

#### Run all tests
```cmd
npm test
```

#### Run tests in headed mode (with browser UI)
```cmd
npm run test:headed
```

#### Run tests in debug mode
```cmd
npm run test:debug
```

#### Run specific test file
```cmd
npx playwright test tests\checkout.spec.js
```

#### Run tests with specific browser
```cmd
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

#### Run tests in UI mode (interactive)
```cmd
npm run test:ui
```

## Viewing Test Reports

After running tests, view the HTML report:

### Linux/macOS
```bash
npm run test:report
```

### Windows
```cmd
npm run test:report
```

The report will open in your default browser showing detailed test results, including:
- Pass/fail status
- Execution time
- Screenshots on failure
- Video recordings on failure
- Detailed error messages

## Test Configuration

The tests are configured to run on three browsers by default:
- Chromium
- Firefox
- WebKit (Safari)

Configuration can be modified in `playwright.config.js`:
- `fullyParallel`: Set to `false` for sequential execution
- `retries`: Number of retry attempts (0 for local, 2 for CI)
- `workers`: Number of parallel workers
- `timeout`: Test timeout settings

## Test Data

Test data is stored in `test-data/checkoutData.json` and includes:
- Valid and invalid user credentials
- Checkout form data
- Expected error messages
- Tax calculation rates
- Sort options

## Key Features Tested

1. **Complete Checkout Flow**
   - Login with valid credentials
   - Sort products by price
   - Add multiple items to cart
   - Verify cart contents
   - Fill checkout information
   - Verify tax calculations (8% tax rate)
   - Complete purchase
   - Verify empty cart after checkout

2. **Field Validation**
   - Required field validation (first name, last name, postal code)
   - Special characters handling
   - Empty field error messages

3. **Cart Management**
   - Add/remove items
   - Cart persistence
   - Cart badge updates

4. **Price Calculations**
   - Item total = Σ(item price × quantity)
   - Tax = item total × 8%
   - Total = item total + tax

5. **Performance**
   - Page load times
   - Response times for user actions

## Debugging Tests

### Enable Playwright Inspector
```bash
# Linux/macOS
PWDEBUG=1 npx playwright test

# Windows
set PWDEBUG=1
npx playwright test
```

### Take screenshots during test
Tests automatically capture screenshots on failure. Find them in the test results.

### Record videos
Videos are recorded for failed tests by default. Configure in `playwright.config.js`.

## CI/CD Integration

To run tests in CI/CD pipelines:

```bash
# Install dependencies
npm ci

# Install browsers with dependencies
npx playwright install --with-deps

# Run tests
npm test
```

## Troubleshooting

### Common Issues

1. **Browser installation fails**
   - Run: `npx playwright install --with-deps`

2. **Tests timeout**
   - Increase timeout in `playwright.config.js`
   - Check network connectivity to https://www.saucedemo.com

3. **Permission errors on Linux**
   - Run: `sudo npx playwright install-deps`

4. **Tests fail on specific browser**
   - Update browser: `npx playwright install <browser-name>`

## Code Comments

The automation code includes comments explaining:
- Page object pattern implementation
- Test data usage
- Assertion strategies
- Helper function utilities
- Error handling approaches

## Contributing

When adding new tests:
1. Follow the existing page object pattern
2. Add test data to `checkoutData.json`
3. Update documentation
4. Ensure tests are independent and can run in any order
5. Add appropriate assertions and error handling

## Author

Test automation framework developed for SauceDemo checkout flow testing assignment.