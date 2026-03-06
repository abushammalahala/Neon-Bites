# Cart Implementation Plan

## Information Gathered:
- **App.tsx**: Main application component with routing and state management for pages and selected dish
- **types.ts**: Contains Dish and Page types
- **Navbar.tsx**: Navigation with logo, menu links, and "Order Now" button (already imports ShoppingCart but not used)
- **DishCard.tsx**: Displays dish cards with hover overlay showing "Add to Order" button
- **constants.ts**: Contains FEATURED_DISHES array

## Plan:

### 1. Update src/types.ts
- Add CartItem interface with dish, quantity properties
- Add 'cart' to Page type

### 2. Update src/App.tsx
- Add cart state (array of CartItem)
- Add cart helper functions (addToCart, removeFromCart, clearCart, getCartTotal)
- Pass cart state and functions to Navbar

### 3. Update src/components/Navbar.tsx
- Add cart icon from lucide-react (already imported!)
- Add cart badge showing item count
- Add onCartClick prop to handle cart page navigation

### 4. Update src/components/DishCard.tsx
- Add onAddToCart prop
- Connect "Add to Order" button to call onAddToCart

### 5. Create src/pages/Cart.tsx
- Create cart page to display added items
- Show item details, quantities, subtotal
- Add remove item functionality
- Show total price

### 6. Update App.tsx
- Add cart page route in the AnimatePresence

## Followup Steps:
- Test cart functionality by adding items
- Verify cart count updates in navbar
- Verify cart page displays correct items and totals
