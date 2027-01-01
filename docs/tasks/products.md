# Catalogue, search and stock

- **Branch:** `feature/products`
- **Screens:** `frontend/src/features/products/`
- **Example behaviour:** `frontend/src/api/mock/products.js`
- **Needs:** none. Start first, because cart and orders need products.

The endpoints are in the "products" part of [API.md](../API.md).

## Check it

Put `VITE_LIVE_MODULES=products` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Search "bluetooth" in the header and get 2 products.
- [ ] Every filter and sort option changes the list.
- [ ] Add, edit and delete a product on the admin page.
