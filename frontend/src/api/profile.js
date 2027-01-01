import { request } from "./client";

const call = (method, path, options) => request("profile", method, path, options);

export const getProfile = () => call("GET", "/profile");
export const updateProfile = (body) => call("PUT", "/profile", { body });

export const listAddresses = () => call("GET", "/addresses");
export const createAddress = (body) => call("POST", "/addresses", { body });
export const updateAddress = (id, body) => call("PUT", `/addresses/${id}`, { body });
export const deleteAddress = (id) => call("DELETE", `/addresses/${id}`);

export const listWishlist = () => call("GET", "/wishlist"); // returns products
export const addToWishlist = (productId) => call("POST", `/wishlist/${productId}`);
export const removeFromWishlist = (productId) => call("DELETE", `/wishlist/${productId}`);

export const listReviews = (productId) => call("GET", `/products/${productId}/reviews`);
export const addReview = (productId, body) =>
  call("POST", `/products/${productId}/reviews`, { body });
