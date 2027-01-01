# Profile, addresses, wishlist and reviews

- **Branch:** `feature/profile`
- **Screens:** `frontend/src/features/profile/`
- **Example behaviour:** `frontend/src/api/mock/profile.js`
- **Needs:** `auth-users` for the users, `products` for the wishlist.

The endpoints are in the "profile" part of [API.md](../API.md).

## Check it

Put `VITE_LIVE_MODULES=profile` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Change your name and see it in the header.
- [ ] Add an address and pick it in checkout.
- [ ] Post a review and see the product's rating change.
