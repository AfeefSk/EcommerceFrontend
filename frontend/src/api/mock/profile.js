import { getDb, newId } from "./db";
import { fail, findOr404, publicUser, toProduct } from "./helpers";

const ownAddresses = (me) => getDb().addresses.filter((a) => a.userId === me.id);
const wishlistOf = (me) => (getDb().wishlists[me.id] ??= []);
const wishlistProducts = (me) =>
  wishlistOf(me).map((id) => toProduct(findOr404(getDb().products, id, "Product")));

function readAddress(body) {
  const { fullName, phone, addressLine, city, state, pincode, addressType } = body;
  if (!/^\d{10}$/.test(phone)) fail(400, "Enter a 10-digit phone number.");
  if (!/^\d{6}$/.test(pincode)) fail(400, "Enter a 6-digit PIN code.");
  return { fullName, phone, addressLine, city, state, pincode, addressType };
}

export default {
  "GET /profile": ({ me }) => publicUser(me),
  "PUT /profile": ({ me, body }) => {
    const email = body.email.trim().toLowerCase();
    if (getDb().users.some((u) => u.id !== me.id && u.email === email)) {
      fail(409, "Another account already uses this email.");
    }
    Object.assign(me, { fullName: body.fullName.trim(), email, phone: body.phone });
    return publicUser(me);
  },

  "GET /addresses": ({ me }) => ownAddresses(me),
  "POST /addresses": ({ me, body }) => {
    const row = { id: newId(), userId: me.id, ...readAddress(body) };
    getDb().addresses.push(row);
    return row;
  },
  "PUT /addresses/:id": ({ me, id, body }) =>
    Object.assign(findOr404(ownAddresses(me), id, "Address"), readAddress(body)),
  "DELETE /addresses/:id": ({ me, id }) => {
    const row = findOr404(ownAddresses(me), id, "Address");
    getDb().addresses = getDb().addresses.filter((a) => a !== row);
  },

  "GET /wishlist": ({ me }) => wishlistProducts(me),
  "POST /wishlist/:productId": ({ me, productId }) => {
    const product = findOr404(getDb().products, productId, "Product");
    if (!wishlistOf(me).includes(product.id)) wishlistOf(me).push(product.id);
    return wishlistProducts(me);
  },
  "DELETE /wishlist/:productId": ({ me, productId }) => {
    getDb().wishlists[me.id] = wishlistOf(me).filter((id) => id !== Number(productId));
    return wishlistProducts(me);
  },

  "GET /products/:productId/reviews": ({ productId }) =>
    getDb().reviews
      .filter((r) => r.productId === Number(productId))
      .map((r) => ({ ...r, userName: getDb().users.find((u) => u.id === r.userId)?.fullName ?? "Customer" }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  "POST /products/:productId/reviews": ({ me, productId, body }) => {
    const product = findOr404(getDb().products, productId, "Product");
    if (!(body.rating >= 1 && body.rating <= 5)) fail(400, "Choose a rating from 1 to 5.");
    if (getDb().reviews.some((r) => r.productId === product.id && r.userId === me.id)) {
      fail(409, "You have already reviewed this product.");
    }
    const row = {
      id: newId(), productId: product.id, userId: me.id, rating: body.rating,
      comment: body.comment.trim(), createdAt: new Date().toISOString(),
    };
    getDb().reviews.push(row);
    return { ...row, userName: me.fullName };
  },
};
