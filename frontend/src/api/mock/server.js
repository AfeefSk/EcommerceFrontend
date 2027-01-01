// A tiny fake server. The paths are exactly the ones in docs/API.md, so each route here
// shows what the matching Spring Boot endpoint has to do.
import { getSession } from "../session";
import { getDb, saveDb } from "./db";
import { fail } from "./helpers";
import authUsers from "./auth-users";
import cartCheckout from "./cart-checkout";
import orders from "./orders";
import products from "./products";
import profile from "./profile";

const PUBLIC = [/^POST \/auth\//, /^GET \/products/, /^GET \/categories/];

const routes = Object.entries({ ...authUsers, ...products, ...cartCheckout, ...orders, ...profile })
  .map(([key, handler]) => {
    const pattern = key.replace(/:(\w+)/g, "(?<$1>[^/]+)");
    return { handler, regex: new RegExp(`^${pattern}$`) };
  });

// When auth-users is live but other modules are mock, the user may be unknown here. Add them.
function currentUser() {
  const user = getSession()?.user;
  if (!user) return null;
  const { users } = getDb();
  let me = users.find((u) => u.id === user.id) ?? users.find((u) => u.email === user.email);
  if (!me) {
    me = { ...user, active: true };
    users.push(me);
  }
  return me;
}

export async function handleMock(method, path, { body = {}, params = {} }) {
  await new Promise((resolve) => setTimeout(resolve, 120)); // feels like a network call
  const key = `${method} ${path}`;
  const route = routes.find(({ regex }) => regex.test(key));
  if (!route) fail(404, `No mock route for ${key}`);

  const me = currentUser();
  if (!PUBLIC.some((rule) => rule.test(key))) {
    if (!me || !me.active) fail(401, "Log in to continue.");
    if (path.startsWith("/admin") && me.role !== "ADMIN") fail(403, "Only admins can do this.");
  }
  const result = route.handler({ me, body, params, ...key.match(route.regex).groups });
  saveDb();
  return result === undefined ? null : structuredClone(result);
}
