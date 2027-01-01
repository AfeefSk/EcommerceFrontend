# Cart and payment

- **Branch:** `feature/cart-checkout`
- **Screens:** `frontend/src/features/cart-checkout/`
- **Example behaviour:** `frontend/src/api/mock/cart-checkout.js`
- **Needs:** `products`, and `orders` for payments.

The endpoints are in the "cart-checkout" part of [API.md](../API.md).

## Check it

Put `VITE_LIVE_MODULES=cart-checkout` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Add an item, restart the browser, log in again: it is still there.
- [ ] Add items as a guest, then log in: they move into your cart.
- [ ] Decline a payment, then pay again from the order page.
