import { getDb, newId } from "./db";
import { fail, findOr404, toProduct } from "./helpers";

const sorters = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

function readProduct(body) {
  const price = Number(body.price);
  const stock = Number(body.stock);
  if (!body.name?.trim()) fail(400, "Enter a product name.");
  if (!(price > 0)) fail(400, "Enter a price above zero.");
  if (!Number.isInteger(stock) || stock < 0) fail(400, "Stock must be zero or more.");
  findOr404(getDb().categories, body.categoryId, "Category");
  return {
    name: body.name.trim(), brand: body.brand?.trim() ?? "", description: body.description ?? "",
    categoryId: Number(body.categoryId), price, stock,
    imageUrl: body.imageUrl?.trim() || "/products/placeholder.svg",
  };
}

function readCategory(body, ownId) {
  const name = body.name?.trim();
  if (!name) fail(400, "Enter a category name.");
  const taken = getDb().categories.some(
    (c) => c.id !== ownId && c.name.toLowerCase() === name.toLowerCase());
  if (taken) fail(409, "A category with this name already exists.");
  return name;
}

export default {
  "GET /products": ({ params }) => {
    const words = (params.search ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    const rows = getDb().products.map(toProduct).filter((p) => {
      const text = `${p.name} ${p.brand} ${p.categoryName}`.toLowerCase();
      return (
        words.every((word) => text.includes(word)) &&
        (!params.category || p.categoryId === Number(params.category)) &&
        (!params.maxPrice || p.price <= Number(params.maxPrice)) &&
        (!params.minRating || p.rating >= Number(params.minRating))
      );
    });
    return sorters[params.sort] ? rows.sort(sorters[params.sort]) : rows;
  },
  "GET /products/:id": ({ id }) => toProduct(findOr404(getDb().products, id, "Product")),
  "GET /categories": () => getDb().categories,

  "POST /admin/products": ({ body }) => {
    const row = { id: newId(), ...readProduct(body) };
    getDb().products.push(row);
    return toProduct(row);
  },
  "PUT /admin/products/:id": ({ id, body }) =>
    toProduct(Object.assign(findOr404(getDb().products, id, "Product"), readProduct(body))),
  "DELETE /admin/products/:id": ({ id }) => {
    const db = getDb();
    const { id: productId } = findOr404(db.products, id, "Product");
    db.products = db.products.filter((p) => p.id !== productId);
    db.reviews = db.reviews.filter((r) => r.productId !== productId);
    for (const key in db.carts) db.carts[key] = db.carts[key].filter((i) => i.productId !== productId);
    for (const key in db.wishlists) db.wishlists[key] = db.wishlists[key].filter((p) => p !== productId);
  },
  "PATCH /admin/products/:id/stock": ({ id, body }) => {
    if (!Number.isInteger(body.stock) || body.stock < 0) fail(400, "Stock must be zero or more.");
    const row = findOr404(getDb().products, id, "Product");
    row.stock = body.stock;
    return toProduct(row);
  },

  "POST /admin/categories": ({ body }) => {
    const row = { id: newId(), name: readCategory(body) };
    getDb().categories.push(row);
    return row;
  },
  "PUT /admin/categories/:id": ({ id, body }) => {
    const row = findOr404(getDb().categories, id, "Category");
    row.name = readCategory(body, row.id);
    return row;
  },
  "DELETE /admin/categories/:id": ({ id }) => {
    const db = getDb();
    const row = findOr404(db.categories, id, "Category");
    if (db.products.some((p) => p.categoryId === row.id)) {
      fail(409, "This category still has products. Move or delete them first.");
    }
    db.categories = db.categories.filter((c) => c !== row);
  },
};
