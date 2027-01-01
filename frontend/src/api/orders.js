import { request } from "./client";

const call = (method, path, options) => request("orders", method, path, options);

export const placeOrder = (addressId, paymentMethod) =>
  call("POST", "/orders", { body: { addressId, paymentMethod } });
export const listOrders = () => call("GET", "/orders");
export const getOrder = (id) => call("GET", `/orders/${id}`);
export const cancelOrder = (id) => call("POST", `/orders/${id}/cancel`);

export const listAllOrders = () => call("GET", "/admin/orders");
export const changeOrderStatus = (id, status) =>
  call("PATCH", `/admin/orders/${id}/status`, { body: { status } });
