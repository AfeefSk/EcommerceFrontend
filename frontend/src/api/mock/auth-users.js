import { getDb, newId } from "./db";
import { fail, findOr404, publicUser } from "./helpers";

const session = (user) => ({ token: `mock-${user.id}`, user: publicUser(user) });

export default {
  "POST /auth/register": ({ body }) => {
    const email = body.email.trim().toLowerCase();
    if (getDb().users.some((user) => user.email === email)) {
      fail(409, "An account with this email already exists. Log in instead.");
    }
    if (body.password.length < 8) fail(400, "Use a password with at least 8 characters.");
    const user = {
      id: newId(), fullName: body.fullName.trim(), email, phone: body.phone,
      password: body.password, role: "CUSTOMER", active: true,
    };
    getDb().users.push(user);
    return session(user);
  },

  "POST /auth/login": ({ body }) => {
    const email = body.email.trim().toLowerCase();
    const user = getDb().users.find((u) => u.email === email && u.password === body.password);
    if (!user) fail(401, "That email and password don't match. Check both and try again.");
    if (!user.active) fail(403, "This account is turned off. Contact the store admin.");
    return session(user);
  },

  "GET /admin/users": () => getDb().users.map(publicUser),

  "PATCH /admin/users/:id/role": ({ id, body, me }) => {
    if (Number(id) === me.id) fail(400, "You can't change your own role.");
    const user = findOr404(getDb().users, id, "User");
    user.role = body.role;
    return publicUser(user);
  },

  "PATCH /admin/users/:id/active": ({ id, body, me }) => {
    if (Number(id) === me.id) fail(400, "You can't turn off your own account.");
    const user = findOr404(getDb().users, id, "User");
    user.active = body.active;
    return publicUser(user);
  },
};
