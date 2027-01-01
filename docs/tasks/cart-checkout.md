# Cart and payment

- **Branch:** `feature/cart-checkout`
- **Backend code:** `backend/src/main/java/com/shopease/cart/`
- **Screens:** `frontend/src/features/cart-checkout/`
- **Example behaviour:** `frontend/src/api/mock/cart-checkout.js`
- **Tables:** `cart_items`
- **Needs:** `products`, and `orders` for payments.

The endpoints are in the "cart-checkout" part of [API.md](../API.md).

## To do

- [ ] Entity and repository for `cart_items`.
- [ ] Return the whole cart, with products and total, from every cart endpoint.
- [ ] Add, change quantity and remove.
- [ ] Refuse a quantity above the stock (409).
- [ ] Test payment: set the order to `PAID` or `FAILED`.
- [ ] Agree with the orders member on who empties the cart. The contract says `POST /orders` does.

## Check it

Put `VITE_LIVE_MODULES=cart-checkout` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Add an item, restart the browser, log in again: it is still there.
- [ ] Add items as a guest, then log in: they move into your cart.
- [ ] Decline a payment, then pay again from the order page.
