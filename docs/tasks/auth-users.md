# Login, accounts and roles

- **Branch:** `feature/auth-users`
- **Screens:** `frontend/src/features/auth-users/`
- **Example behaviour:** `frontend/src/api/mock/auth-users.js`
- **Needs:** none. Start first, because every other branch needs your login.

The endpoints are in the "auth-users" part of [API.md](../API.md).

## Check it

Put `VITE_LIVE_MODULES=auth-users` in `frontend/.env.local`, restart `npm run dev`, and try:

- [ ] Register a new account, log out, and log in with it.
- [ ] A wrong password shows a message on the login page.
- [ ] A customer token gets 403 from `/api/admin/users`.
