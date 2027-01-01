import { useState } from "react";
import { createProduct, updateProduct } from "../../api/products";
import { Field } from "../../shared/ui";

const EMPTY = { name: "", brand: "", categoryId: "", price: "", stock: "", imageUrl: "", description: "" };

export default function ProductForm({ product, categories, onClose, onSaved }) {
  const [form, setForm] = useState(product ?? EMPTY);
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const { name, brand, description, imageUrl } = form;
    const body = {
      name, brand, description, imageUrl,
      categoryId: Number(form.categoryId), price: Number(form.price), stock: Number(form.stock),
    };
    try {
      if (product) await updateProduct(product.id, body);
      else await createProduct(body);
      onSaved(product ? `Saved ${name}` : `Added ${name}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h2>{product ? `Edit ${product.name}` : "Add a product"}</h2>
      {error && <p className="form-error" role="alert">{error}</p>}
      <Field label="Name" name="name" required autoFocus value={form.name} onChange={change} />
      <Field label="Brand" name="brand" value={form.brand} onChange={change} />
      <Field label="Category" name="categoryId" as="select" required value={form.categoryId} onChange={change}>
        <option value="">Choose one</option>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </Field>
      <Field label="Price (₹)" name="price" type="number" min="1" step="0.01" required value={form.price} onChange={change} />
      <Field label="Stock" name="stock" type="number" min="0" step="1" required value={form.stock} onChange={change} />
      <Field label="Image link" name="imageUrl" hint="Leave empty to show a parcel." value={form.imageUrl} onChange={change} />
      <Field label="Description" name="description" as="textarea" rows="3" value={form.description} onChange={change} />
      <div className="form-actions">
        <button className="btn">{product ? "Save changes" : "Add product"}</button>
        <button type="button" className="btn quiet" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}
