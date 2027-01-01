import { getDb } from "./db";
import { fail, findOr404, toProduct } from "./helpers";

const rowsOf = (me) => (getDb().carts[me.id] ??= []);

function toCart(me) {
  const items = rowsOf(me).map(({ productId, quantity }) => ({
    product: toProduct(findOr404(getDb().products, productId, "Product")), quantity,
  }));
  return {
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.quantity * item.product.price, 0),
  };
}

function setQuantity(me, productId, quantity) {
  const product = findOr404(getDb().products, productId, "Product");
  if (!Number.isInteger(quantity) || quantity < 1) fail(400, "Quantity must be at least 1.");
  if (product.stock === 0) fail(409, `${product.name} is out of stock.`);
  if (quantity > product.stock) fail(409, `Only ${product.stock} of ${product.name} left.`);
  const row = rowsOf(me).find((item) => item.productId === product.id);
  if (row) row.quantity = quantity;
  else rowsOf(me).push({ productId: product.id, quantity });
  return toCart(me);
}

export default {
  "GET /cart": ({ me }) => toCart(me),
  "POST /cart/items": ({ me, body }) => {
    const current = rowsOf(me).find((item) => item.productId === body.productId)?.quantity ?? 0;
    return setQuantity(me, body.productId, current + body.quantity);
  },
  "PUT /cart/items/:productId": ({ me, productId, body }) => setQuantity(me, productId, body.quantity),
  "DELETE /cart/items/:productId": ({ me, productId }) => {
    getDb().carts[me.id] = rowsOf(me).filter((item) => item.productId !== Number(productId));
    return toCart(me);
  },

  "POST /payments": ({ me, body }) => {
    const order = findOr404(getDb().orders.filter((o) => o.userId === me.id), body.orderId, "Order");
    if (order.status === "CANCELLED") fail(409, "This order was cancelled.");
    if (order.paymentStatus === "PAID") fail(409, "This order is already paid.");
    if (order.paymentMethod === "COD") fail(409, "This order is paid on delivery.");
    order.paymentStatus = body.approve ? "PAID" : "FAILED";
    return order;
  },
};
