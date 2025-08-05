# Use Cases for E-commerce Checkout Flow

## Primary Use Case
**UC-001: Complete Purchase Through Checkout**
- Actor: Registered Buyer
- Precondition: User has valid credentials (standard_user/secret_sauce)
- Description: User completes a purchase by selecting items, adding them to cart, and going through checkout process

## Detailed Use Cases

### UC-002: User Authentication
- Actor: Registered Buyer
- Description: User logs into the system with valid credentials
- Success Scenario: User gains access to the inventory page
- Failure Scenario: Invalid credentials show error message

### UC-003: Browse and Sort Products
- Actor: Authenticated User
- Description: User views available products and sorts them by price
- Includes: 
  - View product details (name, price, description)
  - Sort by lowest price
  - Sort by highest price
  - Sort by name (A-Z)
  - Sort by name (Z-A)

### UC-004: Manage Shopping Cart
- Actor: Authenticated User
- Description: User adds/removes items from shopping cart
- Includes:
  - Add single item to cart
  - Add multiple items to cart
  - View cart badge count
  - Remove items from cart
  - Update item quantities

### UC-005: Review Cart Contents
- Actor: Authenticated User
- Description: User reviews items in cart before checkout
- Includes:
  - View all cart items with details
  - Verify item prices
  - Verify item quantities
  - Continue shopping option
  - Proceed to checkout option

### UC-006: Enter Checkout Information
- Actor: Authenticated User
- Description: User provides required shipping information
- Includes:
  - Enter first name (required)
  - Enter last name (required)
  - Enter postal code (required)
  - Validate required fields
  - Cancel checkout option

### UC-007: Review Order Summary
- Actor: Authenticated User
- Description: User reviews final order details before payment
- Includes:
  - View all items with prices
  - View item total calculation
  - View tax calculation (8% of item total)
  - View final total (item total + tax)
  - Verify shipping information

### UC-008: Complete Purchase
- Actor: Authenticated User
- Description: User finalizes the purchase
- Post-condition: 
  - Order confirmation displayed
  - Cart is emptied
  - Thank you message shown

### UC-009: Return to Shopping
- Actor: Authenticated User
- Description: User returns to inventory after checkout
- Post-condition: Cart badge shows 0 items

## Edge Cases

### UC-010: Checkout with Empty Cart
- Actor: Authenticated User
- Description: User attempts checkout with no items
- Expected: User cannot proceed to checkout

### UC-011: Session Management
- Actor: Any User
- Description: Handle user session timeout or logout
- Expected: User redirected to login page

### UC-012: Inventory Validation
- Actor: Authenticated User
- Description: Verify item availability during checkout
- Expected: Items remain available throughout checkout process