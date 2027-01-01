# Catalogue, search and stock

- **Branch:** `feature/products`
- **Backend code:** `backend/src/main/java/com/shopease/products/`
- **Screens:** `frontend/src/features/products/`
- **Example behaviour:** `frontend/src/api/mock/products.js`
- **Tables:** `categories`, `products`
- **Needs:** none. Start first, because cart and orders need products.

The endpoints are in the "products" part of [API.md](../API.md).

## To do

- [ ] Entities and repositories for both tables.
- [ ] Product list with search, category, price and rating filters, and sorting.
- [ ] Product details and category list.
- [ ] `rating` and `reviewCount` calculated from the `reviews` table.
- [ ] Admin: add, edit and delete products, and update stock.
- [ ] Admin: add, rename and delete categories. Refuse to delete one that still has products (409).
- [ ] Check input with `@Valid`: name needed, price above zero, stock zero or more.

## Check it

Put `VITE_LIVE_MODULES=products` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Search "bluetooth" in the header and get 2 products.
- [ ] Every filter and sort option changes the list.
- [ ] Add, edit and delete a product on the admin page.
