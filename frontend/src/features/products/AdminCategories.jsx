import { useState } from "react";
import { createCategory, deleteCategory, listCategories, listProducts, updateCategory } from "../../api/products";
import { plural } from "../../shared/format";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { ConfirmButton, Field, Loaded } from "../../shared/ui";

const load = async () => {
  const [categories, products] = await Promise.all([listCategories(), listProducts()]);
  return categories.map((c) => ({ ...c, count: products.filter((p) => p.categoryId === c.id).length }));
};

export default function AdminCategories() {
  const toast = useToast();
  const categories = useLoad(load, "categories");
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null); // { id, name }

  const run = async (action, message) => {
    try {
      await action();
      toast(message);
      categories.reload();
      return true;
    } catch (err) {
      toast(err.message, "error");
      return false;
    }
  };

  const add = async (e) => {
    e.preventDefault();
    if (await run(() => createCategory({ name }), `Added ${name}`)) setName("");
  };
  const rename = async (e) => {
    e.preventDefault();
    if (await run(() => updateCategory(editing.id, { name: editing.name }), `Renamed to ${editing.name}`)) setEditing(null);
  };

  return (
    <>
      <h1>Categories</h1>
      <form className="inline-form" onSubmit={add}>
        <Field label="New category" required value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn">Add category</button>
      </form>
      <Loaded state={categories}>
        {(rows) => (
          <ul className="list">
            {rows.map((c) => (
              <li key={c.id}>
                {editing?.id === c.id ? (
                  <form className="inline-form" onSubmit={rename}>
                    <Field label="Name" required autoFocus value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
                    <button className="btn small">Save name</button>
                    <button type="button" className="btn quiet small" onClick={() => setEditing(null)}>Cancel</button>
                  </form>
                ) : (
                  <>
                    <strong>{c.name}</strong>
                    <span>{plural(c.count, "product")}</span>
                    <span className="actions">
                      <button className="link" onClick={() => setEditing(c)}>Rename</button>
                      <ConfirmButton label="Delete" question="Delete it?" yes="Delete" onConfirm={() => run(() => deleteCategory(c.id), `Deleted ${c.name}`)} />
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </Loaded>
    </>
  );
}
