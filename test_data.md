# Test Data Sets for E-commerce Checkout Tests

## User Credentials

### Valid Users
```json
{
  "valid_users": [
    {
      "username": "standard_user",
      "password": "secret_sauce",
      "description": "Standard user with full access"
    }
  ]
}
```

### Invalid Users (for negative testing)
```json
{
  "invalid_users": [
    {
      "username": "invalid_user",
      "password": "wrong_password",
      "description": "Non-existent user"
    },
    {
      "username": "standard_user",
      "password": "wrong_password",
      "description": "Valid username, wrong password"
    },
    {
      "username": "",
      "password": "secret_sauce",
      "description": "Empty username"
    },
    {
      "username": "standard_user",
      "password": "",
      "description": "Empty password"
    }
  ]
}
```

## Checkout Information Test Data

### Valid Checkout Data
```json
{
  "valid_checkout_data": [
    {
      "firstName": "John",
      "lastName": "Doe",
      "postalCode": "12345",
      "description": "Basic valid data"
    },
    {
      "firstName": "Mary-Jane",
      "lastName": "O'Connor",
      "postalCode": "90210-1234",
      "description": "Names with special characters"
    },
    {
      "firstName": "José",
      "lastName": "García",
      "postalCode": "K1A 0B1",
      "description": "International characters"
    },
    {
      "firstName": "A",
      "lastName": "B",
      "postalCode": "1",
      "description": "Minimum length values"
    }
  ]
}
```

### Invalid Checkout Data
```json
{
  "invalid_checkout_data": [
    {
      "firstName": "",
      "lastName": "Doe",
      "postalCode": "12345",
      "expectedError": "Error: First Name is required"
    },
    {
      "firstName": "John",
      "lastName": "",
      "postalCode": "12345",
      "expectedError": "Error: Last Name is required"
    },
    {
      "firstName": "John",
      "lastName": "Doe",
      "postalCode": "",
      "expectedError": "Error: Postal Code is required"
    },
    {
      "firstName": " ",
      "lastName": " ",
      "postalCode": " ",
      "expectedError": "Validation should fail for whitespace-only input"
    }
  ]
}
```

## Product Selection Data

### Item Selection Combinations
```json
{
  "item_selections": [
    {
      "testCase": "Two lowest price items",
      "sortBy": "Price (low to high)",
      "itemsToSelect": [0, 1],
      "description": "Select first two items after sorting by lowest price"
    },
    {
      "testCase": "Mix of price ranges",
      "sortBy": "Price (low to high)",
      "itemsToSelect": [0, 5],
      "description": "Select cheapest and most expensive items"
    },
    {
      "testCase": "All items",
      "sortBy": "Name (A to Z)",
      "itemsToSelect": "all",
      "description": "Add all available items to cart"
    },
    {
      "testCase": "Single item",
      "sortBy": "Price (high to low)",
      "itemsToSelect": [0],
      "description": "Select only the most expensive item"
    }
  ]
}
```

## Expected Calculations

### Tax Calculation Test Data
```json
{
  "tax_calculations": [
    {
      "itemTotal": 7.99,
      "expectedTax": 0.64,
      "expectedTotal": 8.63
    },
    {
      "itemTotal": 29.99,
      "expectedTax": 2.40,
      "expectedTotal": 32.39
    },
    {
      "itemTotal": 49.98,
      "expectedTax": 4.00,
      "expectedTotal": 53.98
    },
    {
      "itemTotal": 109.97,
      "expectedTax": 8.80,
      "expectedTotal": 118.77
    }
  ]
}
```

## Sort Options
```json
{
  "sort_options": [
    {
      "value": "az",
      "text": "Name (A to Z)"
    },
    {
      "value": "za",
      "text": "Name (Z to A)"
    },
    {
      "value": "lohi",
      "text": "Price (low to high)"
    },
    {
      "value": "hilo",
      "text": "Price (high to low)"
    }
  ]
}
```

## Page URLs and Elements

### Page Routes
```json
{
  "pages": {
    "login": "/",
    "inventory": "/inventory.html",
    "cart": "/cart.html",
    "checkoutInfo": "/checkout-step-one.html",
    "checkoutOverview": "/checkout-step-two.html",
    "checkoutComplete": "/checkout-complete.html"
  }
}
```

### Expected Page Elements
```json
{
  "page_elements": {
    "login": {
      "username_input": "#user-name",
      "password_input": "#password",
      "login_button": "#login-button",
      "error_message": ".error-message-container"
    },
    "inventory": {
      "sort_dropdown": ".product_sort_container",
      "add_to_cart_buttons": ".btn_inventory",
      "cart_badge": ".shopping_cart_badge",
      "cart_link": ".shopping_cart_link",
      "product_items": ".inventory_item"
    },
    "cart": {
      "cart_items": ".cart_item",
      "remove_buttons": ".cart_button",
      "continue_shopping": "#continue-shopping",
      "checkout_button": "#checkout"
    },
    "checkout": {
      "first_name": "#first-name",
      "last_name": "#last-name",
      "postal_code": "#postal-code",
      "continue_button": "#continue",
      "cancel_button": "#cancel",
      "error_message": ".error-message-container"
    },
    "overview": {
      "item_total": ".summary_subtotal_label",
      "tax": ".summary_tax_label",
      "total": ".summary_total_label",
      "finish_button": "#finish"
    }
  }
}
```

## Test Environment Configuration
```json
{
  "environment": {
    "baseUrl": "https://www.saucedemo.com",
    "browser": ["chrome", "firefox", "edge"],
    "viewport": {
      "width": 1280,
      "height": 720
    },
    "timeout": {
      "implicit": 10000,
      "pageLoad": 30000,
      "script": 30000
    },
    "screenshots": {
      "onFailure": true,
      "path": "./screenshots"
    }
  }
}
```

## Expected Messages
```json
{
  "messages": {
    "checkout_complete": {
      "header": "Thank you for your order!",
      "text": "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
    },
    "empty_cart": {
      "text": "Your cart is empty"
    }
  }
}
```