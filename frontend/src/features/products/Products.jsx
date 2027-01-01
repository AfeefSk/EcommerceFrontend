import { useSearchParams } from "react-router-dom";
import { listCategories, listProducts } from "../../api/products";
import { plural, rupees } from "../../shared/format";
import { useLoad } from "../../shared/useLoad";
import { Loaded } from "../../shared/ui";
import ProductCard from "./ProductCard";

const TOP_PRICE = 30000;

// The filters live in the URL, so a filtered list can be shared and the back button works.
export default function Products() {
  const [params, setParams] = useSearchParams();
  const filters = Object.fromEntries(params);
  const products = useLoad(() => listProducts(filters), params.toString());
  const categories = useLoad(listCategories, "categories");

  const set = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  };

  const category = categories.data?.find((c) => String(c.id) === filters.category);
  const title = filters.search ? `Results for “${filters.search}”` : (category?.name ?? "All products");

  return (
    <main className="page catalog">
      <details className="filters" open={window.innerWidth > 800}>
        <summary>Filters</summary>
        <fieldset>
          <legend>Category</legend>
          {[{ id: "", name: "All" }, ...(categories.data ?? [])].map((c) => (
            <label key={c.id}>
              <input type="radio" name="category" checked={(filters.category ?? "") === String(c.id)} onChange={() => set("category", c.id)} />
              {c.name}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Price</legend>
          <label className="range">
            Up to {rupees(filters.maxPrice ?? TOP_PRICE)}{!filters.maxPrice && " or more"}
            <input
              type="range" min="500" max={TOP_PRICE} step="500"
              value={filters.maxPrice ?? TOP_PRICE}
              onChange={(e) => set("maxPrice", Number(e.target.value) === TOP_PRICE ? "" : e.target.value)}
            />
          </label>
        </fieldset>
        <fieldset>
          <legend>Customer rating</legend>
          {[["", "Any"], ["4", "4 and up"], ["4.5", "4.5 and up"]].map(([value, label]) => (
            <label key={value}>
              <input type="radio" name="rating" checked={(filters.minRating ?? "") === value} onChange={() => set("minRating", value)} />
              {label}
            </label>
          ))}
        </fieldset>
        <button className="btn quiet small" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
      </details>

      <section>
        <div className="row-heading">
          <div>
            <h1>{title}</h1>
            <p aria-live="polite">{products.data && plural(products.data.length, "product")}</p>
          </div>
          <label className="sort">
            Sort by
            <select value={filters.sort ?? ""} onChange={(e) => set("sort", e.target.value)}>
              <option value="">Recommended</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="rating">Rating</option>
            </select>
          </label>
        </div>
        <Loaded state={products}>
          {(rows) => rows.length ? (
            <div className="shelf">{rows.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          ) : (
            <div className="empty">
              <h2>Nothing matches</h2>
              <p>Try a shorter search or fewer filters.</p>
              <button className="btn" onClick={() => setParams({}, { replace: true })}>Show all products</button>
            </div>
          )}
        </Loaded>
      </section>
    </main>
  );
}
