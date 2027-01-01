import { getDb } from "./db";

export function fail(status, message) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

export const findOr404 = (list, id, what) =>
  list.find((row) => row.id === Number(id)) ?? fail(404, `${what} not found.`);

export const publicUser = ({ id, fullName, email, phone, role, active }) => ({
  id, fullName, email, phone, role, active,
});

// Adds the category name and the rating, the way the real API should return a product.
export function toProduct(row) {
  const { categories, reviews } = getDb();
  const own = reviews.filter((review) => review.productId === row.id);
  const sum = own.reduce((total, review) => total + review.rating, 0);
  return {
    ...row,
    categoryName: categories.find((c) => c.id === row.categoryId)?.name ?? "",
    rating: own.length ? Math.round((sum / own.length) * 10) / 10 : 0,
    reviewCount: own.length,
  };
}
