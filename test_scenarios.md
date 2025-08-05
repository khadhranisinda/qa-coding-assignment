# Test Scenarios for E-commerce Checkout Flow

## Happy Path Scenarios

### TS-001: Complete Checkout with Multiple Items
**Objective:** Verify user can successfully complete a purchase with multiple items
**Preconditions:** 
- User has valid credentials (standard_user/secret_sauce)
- At least 2 items available in inventory

**Steps:**
1. Navigate to login page
2. Enter valid username and password
3. Click login button
4. Verify redirection to inventory page
5. Select "Price (low to high)" from sort dropdown
6. Add first item (lowest price) to cart
7. Add second item to cart
8. Verify cart badge shows "2"
9. Click on shopping cart icon
10. Verify both items appear in cart with correct details
11. Click "Checkout" button
12. Enter first name, last name, and postal code
13. Click "Continue" button
14. Verify checkout overview page displays:
    - Both items with correct prices
    - Item total (sum of item prices)
    - Tax amount (8% of item total)
    - Total (item total + tax)
15. Click "Finish" button
16. Verify thank you message appears
17. Click "Back Home" button
18. Verify cart badge shows "0"

**Expected Result:** Purchase completed successfully, cart is empty

### TS-002: Checkout with Different Sort Orders
**Objective:** Verify checkout works regardless of sort order
**Steps:**
1. Login with valid credentials
2. Sort by "Price (high to low)"
3. Add most expensive item to cart
4. Sort by "Name (A to Z)"
5. Add first alphabetical item to cart
6. Complete checkout process
7. Verify items maintain correct prices

**Expected Result:** Items retain original prices regardless of sort order

## Negative Test Scenarios

### TS-003: Checkout with Missing Required Fields
**Objective:** Verify validation for required checkout fields
**Steps:**
1. Login and add items to cart
2. Navigate to checkout information page
3. Leave first name empty, fill other fields
4. Click Continue
5. Verify error: "Error: First Name is required"
6. Fill first name, clear last name
7. Click Continue
8. Verify error: "Error: Last Name is required"
9. Fill last name, clear postal code
10. Click Continue
11. Verify error: "Error: Postal Code is required"

**Expected Result:** Appropriate error messages for each missing field

### TS-004: Empty Cart Checkout Attempt
**Objective:** Verify user cannot checkout with empty cart
**Steps:**
1. Login with valid credentials
2. Navigate directly to cart page (without adding items)
3. Verify checkout button is disabled or not present

**Expected Result:** Cannot proceed to checkout with empty cart

## Boundary Test Scenarios

### TS-005: Checkout with Single Item
**Objective:** Verify checkout works with minimum items (1)
**Steps:**
1. Login and add only one item to cart
2. Complete checkout process
3. Verify calculations are correct for single item

**Expected Result:** Checkout successful with correct calculations

### TS-006: Checkout with All Available Items
**Objective:** Verify checkout with maximum items
**Steps:**
1. Login and add all available items to cart
2. Verify cart badge shows correct count
3. Complete checkout process
4. Verify all items appear in checkout overview

**Expected Result:** All items processed correctly

## Data Validation Scenarios

### TS-007: Tax Calculation Accuracy
**Objective:** Verify 8% tax calculation is accurate
**Test Data Examples:**
- Item total: $29.99 → Tax: $2.40 → Total: $32.39
- Item total: $49.98 → Tax: $4.00 → Total: $53.98
- Item total: $89.97 → Tax: $7.20 → Total: $97.17

**Expected Result:** Tax calculations match 8% formula

### TS-008: Special Characters in Checkout Fields
**Objective:** Test checkout fields with special characters
**Test Data:**
- First Name: "Mary-Jane", "O'Brien", "José"
- Last Name: "Smith-Jones", "D'Angelo"
- Postal Code: "12345-6789", "K1A 0B1", "90210"

**Expected Result:** Valid special characters accepted

## Navigation Scenarios

### TS-009: Back Navigation During Checkout
**Objective:** Verify back navigation maintains cart state
**Steps:**
1. Add items to cart
2. Navigate to checkout information
3. Click browser back button
4. Verify cart still contains items
5. Proceed again to checkout
6. Complete purchase

**Expected Result:** Cart state preserved during navigation

### TS-010: Cancel Checkout Process
**Objective:** Verify cancel option during checkout
**Steps:**
1. Add items to cart
2. Navigate to checkout information page
3. Click "Cancel" button
4. Verify return to cart page
5. Verify items still in cart

**Expected Result:** Cart maintains state after cancellation

## Session Management Scenarios

### TS-011: Logout During Checkout
**Objective:** Verify behavior when user logs out mid-checkout
**Steps:**
1. Add items to cart
2. Begin checkout process
3. Click logout from menu
4. Login again with same credentials
5. Check cart state

**Expected Result:** Define expected cart persistence behavior

### TS-012: Remove Items During Checkout
**Objective:** Verify removing items from cart page
**Steps:**
1. Add 3 items to cart
2. Go to cart page
3. Remove one item
4. Verify cart updates correctly
5. Continue to checkout with remaining items

**Expected Result:** Cart and totals update correctly

## Performance Scenarios

### TS-013: Page Load Times
**Objective:** Verify acceptable page load times
**Acceptance Criteria:**
- Login page: < 2 seconds
- Inventory page: < 3 seconds
- Cart page: < 2 seconds
- Checkout pages: < 2 seconds

**Expected Result:** All pages load within acceptable time