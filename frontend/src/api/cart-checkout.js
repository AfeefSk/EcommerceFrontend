import { request } from "./client";

const call = (method, path, options) => request("cart-checkout", method, path, options);

// Every cart call returns the whole cart: { items: [{ product, quantity }], itemCount, total }
export const getCart = () => call("GET", "/cart");
export const addCartItem = (productId, quantity = 1) =>
  call("POST", "/cart/items", { body: { productId, quantity } });
export const setCartItem = (productId, quantity) =>
  call("PUT", `/cart/items/${productId}`, { body: { quantity } });
export const removeCartItem = (productId) => call("DELETE", `/cart/items/${productId}`);

// Test payment. Returns the updated order.
export const pay = (orderId, approve) => call("POST", "/payments", { body: { orderId, approve } });
