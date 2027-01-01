# Placing and tracking orders

- **Branch:** `feature/orders`
- **Screens:** `frontend/src/features/orders/`
- **Example behaviour:** `frontend/src/api/mock/orders.js`
- **Needs:** `products` for stock, `cart-checkout` for the cart, `profile` for the address.

The endpoints are in the "orders" part of [API.md](../API.md).

## Check it

Put `VITE_LIVE_MODULES=orders` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Place a COD order: the stock goes down and the cart is empty.
- [ ] Cancel it: the stock goes back up.
- [ ] Move an order from placed to delivered as admin, and see it on the customer's tracking.
