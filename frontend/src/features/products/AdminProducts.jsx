import { useState } from "react";
import { deleteProduct, listCategories, listProducts, updateStock } from "../../api/products";
import { plural, rupees } from "../../shared/format";
import ProductImage from "../../shared/ProductImage";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { ConfirmButton, Loaded } from "../../shared/ui";
import ProductForm from "./ProductForm";

function StockInput({ product, onSave }) {
  const [value, setValue] = useState(product.stock);
  const changed = Number(value) !== product.stock;
  return (
    <form className="stock-input" onSubmit={(e) => { e.preventDefault(); onSave(Number(value)); }}>
      <input type="number" min="0" step="1" required aria-label={`Stock of ${product.name}`} value={value} onChange={(e) => setValue(e.target.value)} />
      {changed && <button className="link">Save</button>}
    </form>
  );
}

export default function AdminProducts() {
  const toast = useToast();
  const products = useLoad(() => listProducts(), "products");
  const categories = useLoad(listCategories, "categories");
  const [editing, setEditing] = useState(null); // null, "new" or a product
  const [lowOnly, setLowOnly] = useState(false);

  const run = async (action, message) => {
    try {
      await action();
      toast(message);
      products.reload();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <>
      <div className="row-heading">
        <h1>Products and stock</h1>
        <button className="btn" onClick={() => setEditing("new")}>Add product</button>
      </div>
      {editing && categories.data && (
        <ProductForm
          key={editing.id ?? "new"}
          product={editing === "new" ? null : editing}
          categories={categories.data}
          onClose={() => setEditing(null)}
          onSaved={(message) => { setEditing(null); toast(message); products.reload(); }}
        />
      )}
      <label className="check">
        <input type="checkbox" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} />
        Show only low stock (under 5)
      </label>
      <Loaded state={products}>
        {(all) => {
          const rows = lowOnly ? all.filter((p) => p.stock < 5) : all;
          return (
            <>
              <p>{plural(rows.length, "product")}</p>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Product</th><th>Category</th><th className="num">Price</th><th>Stock</th><th><span className="sr-only">Actions</span></th></tr></thead>
                  <tbody>
                    {rows.map((p) => (
                      <tr key={p.id} className={p.stock < 5 ? "warn" : undefined}>
                        <td><span className="with-image"><ProductImage src={p.imageUrl} />{p.name}</span></td>
                        <td>{p.categoryName}</td>
                        <td className="num">{rupees(p.price)}</td>
                        <td><StockInput key={p.stock} product={p} onSave={(stock) => run(() => updateStock(p.id, stock), `Stock of ${p.name} is now ${stock}`)} /></td>
                        <td className="actions">
                          <button className="link" onClick={() => { setEditing(p); window.scrollTo(0, 0); }}>Edit</button>
                          <ConfirmButton label="Delete" question="Delete it?" yes="Delete" onConfirm={() => run(() => deleteProduct(p.id), `Deleted ${p.name}`)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          );
        }}
      </Loaded>
    </>
  );
}
