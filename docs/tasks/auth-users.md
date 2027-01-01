# Login, accounts and roles

- **Branch:** `feature/auth-users`
- **Backend code:** `backend/src/main/java/com/shopease/auth/`
- **Screens:** `frontend/src/features/auth-users/`
- **Example behaviour:** `frontend/src/api/mock/auth-users.js`
- **Tables:** `users`
- **Needs:** none. Start first, because every other branch needs your login.

The endpoints are in the "auth-users" part of [API.md](../API.md).

## To do

- [ ] Add Spring Security and a JWT library to `pom.xml`.
- [ ] User entity and repository for the `users` table.
- [ ] Register: BCrypt-hash the password, refuse an email that already exists.
- [ ] Login: return a token and the user. Refuse accounts that are turned off.
- [ ] Read the token on every request, and replace the temporary `CurrentUser.id()`.
- [ ] Access rules: public paths as listed in `docs/API.md`, `/admin/**` for admins only, everything else for logged-in users.
- [ ] Return 401 and 403 as `{ "message": "..." }`, like all other errors.
- [ ] Admin: list users, change a role, turn an account on or off. Admins cannot change their own.

## Check it

Put `VITE_LIVE_MODULES=auth-users` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Log in with both test accounts from `db/seed.sql`.
- [ ] A wrong password shows a message on the login page.
- [ ] A customer token gets 403 from `/api/admin/users`.
