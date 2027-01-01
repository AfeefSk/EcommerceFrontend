# Profile, addresses, wishlist and reviews

- **Branch:** `feature/profile`
- **Backend code:** `backend/src/main/java/com/shopease/profile/`
- **Screens:** `frontend/src/features/profile/`
- **Example behaviour:** `frontend/src/api/mock/profile.js`
- **Tables:** `addresses`, `wishlist_items`, `reviews`
- **Needs:** `auth-users` for the `users` table, `products` for the wishlist.

The endpoints are in the "profile" part of [API.md](../API.md).

## To do

- [ ] Entities and repositories for the three tables. Reuse the User entity from auth-users.
- [ ] View and update the profile. Refuse an email that someone else uses (409).
- [ ] Address book: list, add, edit and delete, only for the owner.
- [ ] Wishlist: list, add and remove.
- [ ] Reviews: list them for a product, and add one per customer.
- [ ] Check input with `@Valid`: 10-digit phone, 6-digit PIN code, rating 1 to 5.

## Check it

Put `VITE_LIVE_MODULES=profile` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Change your name and see it in the header.
- [ ] Add an address and pick it in checkout.
- [ ] Post a review and see the product's rating change.
