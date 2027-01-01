import { getDb, newId } from "./db";
import { fail, findOr404 } from "./helpers";

const STEPS = ["PLACED", "PACKED", "SHIPPED", "DELIVERED"];
const ownOrder = (me, id) => findOr404(getDb().orders.filter((o) => o.userId === me.id), id, "Order");
const newestFirst = (orders) => [...orders].sort((a, b) => b.id - a.id);

function setStatus(order, status) {
  order.status = status;
  order.history.push({ status, at: new Date().toISOString() });
}

function cancel(order) {
  if (!["PLACED", "PACKED"].includes(order.status)) {
    fail(409, "This order can't be cancelled any more.");
  }
  for (const item of order.items) {
    const product = getDb().products.find((p) => p.id === item.productId);
    if (product) product.stock += item.quantity;
  }
  if (order.paymentStatus === "PAID") order.paymentStatus = "REFUNDED";
  setStatus(order, "CANCELLED");
  return order;
}

export default {
  // Checks stock, copies prices and the address into the order, lowers stock, empties the cart.
  // In the backend all of this must happen in one @Transactional method.
  "POST /orders": ({ me, body }) => {
    const db = getDb();
    const rows = db.carts[me.id] ?? [];
    if (!rows.length) fail(400, "Your cart is empty.");
    if (!["UPI", "CARD", "COD"].includes(body.paymentMethod)) fail(400, "Choose how to pay.");
    const address = findOr404(db.addresses.filter((a) => a.userId === me.id), body.addressId, "Address");
    const items = rows.map(({ productId, quantity }) => {
      const product = findOr404(db.products, productId, "Product");
      if (product.stock < quantity) {
        fail(409, product.stock
          ? `Only ${product.stock} of ${product.name} left. Change the quantity in your cart.`
          : `${product.name} just went out of stock. Remove it from your cart.`);
      }
      return { productId, name: product.name, imageUrl: product.imageUrl, price: product.price, quantity };
    });
    for (const item of items) db.products.find((p) => p.id === item.productId).stock -= item.quantity;
    const { fullName, phone, addressLine, city, state, pincode } = address;
    const order = {
      id: newId(), userId: me.id, customerName: me.fullName, items,
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      address: { fullName, phone, addressLine, city, state, pincode },
      paymentMethod: body.paymentMethod, paymentStatus: "PENDING",
      createdAt: new Date().toISOString(), history: [],
    };
    setStatus(order, "PLACED");
    db.orders.push(order);
    db.carts[me.id] = [];
    return order;
  },
  "GET /orders": ({ me }) => newestFirst(getDb().orders.filter((o) => o.userId === me.id)),
  "GET /orders/:id": ({ me, id }) => ownOrder(me, id),
  "POST /orders/:id/cancel": ({ me, id }) => cancel(ownOrder(me, id)),

  "GET /admin/orders": () => newestFirst(getDb().orders),
  "PATCH /admin/orders/:id/status": ({ id, body }) => {
    const order = findOr404(getDb().orders, id, "Order");
    if (body.status === "CANCELLED") return cancel(order);
    const next = STEPS[STEPS.indexOf(order.status) + 1];
    if (order.status === "CANCELLED" || body.status !== next) {
      fail(409, "Orders move one step at a time: placed, packed, shipped, delivered.");
    }
    if (order.paymentMethod !== "COD" && order.paymentStatus !== "PAID") {
      fail(409, "This order isn't paid yet, so it can't be packed.");
    }
    setStatus(order, next);
    if (next === "DELIVERED" && order.paymentMethod === "COD") order.paymentStatus = "PAID";
    return order;
  },
};
