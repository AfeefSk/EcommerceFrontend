import { request } from "./client";

const call = (method, path, options) => request("products", method, path, options);

// params: search, category (id), maxPrice, minRating, sort (price-asc | price-desc | rating)
export const listProducts = (params) => call("GET", "/products", { params });
export const getProduct = (id) => call("GET", `/products/${id}`);
export const listCategories = () => call("GET", "/categories");

export const createProduct = (body) => call("POST", "/admin/products", { body });
export const updateProduct = (id, body) => call("PUT", `/admin/products/${id}`, { body });
export const deleteProduct = (id) => call("DELETE", `/admin/products/${id}`);
export const updateStock = (id, stock) =>
  call("PATCH", `/admin/products/${id}/stock`, { body: { stock } });

export const createCategory = (body) => call("POST", "/admin/categories", { body });
export const updateCategory = (id, body) => call("PUT", `/admin/categories/${id}`, { body });
export const deleteCategory = (id) => call("DELETE", `/admin/categories/${id}`);
