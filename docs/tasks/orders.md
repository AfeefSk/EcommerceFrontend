# Placing and tracking orders

- **Branch:** `feature/orders`
- **Backend code:** `backend/src/main/java/com/shopease/orders/`
- **Screens:** `frontend/src/features/orders/`
- **Example behaviour:** `frontend/src/api/mock/orders.js`
- **Tables:** `orders`, `order_items`, `order_history`
- **Needs:** `products` for stock, `cart-checkout` for the cart, `profile` for the address.

The endpoints are in the "orders" part of [API.md](../API.md).

## To do

- [ ] Entities and repositories for the three tables.
- [ ] Place an order in one `@Transactional` method, as described in `docs/API.md`.
- [ ] Stop two people buying the last item: lock the product row, or update with `WHERE stock >= :quantity`.
- [ ] Order list and details, only for the customer who owns them.
- [ ] Cancel an order and put the stock back.
- [ ] Admin: list all orders and move them one step at a time.
- [ ] Save each status change in `order_history`.

## Check it

Put `VITE_LIVE_MODULES=orders` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Place a COD order: the stock goes down and the cart is empty.
- [ ] Cancel it: the stock goes back up.
- [ ] Move an order from placed to delivered as admin, and see it on the customer's tracking.
