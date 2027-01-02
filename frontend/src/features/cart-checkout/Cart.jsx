import { useState } from "react";
import { Link } from "react-router-dom";
import { plural, rupees } from "../../shared/format";
import ProductImage from "../../shared/ProductImage";
import { useToast } from "../../shared/toast";
import { Empty, Quantity } from "../../shared/ui";
import { useCart } from "./useCart";

export default function Cart() {
  const { items, itemCount, total, ready, setQuantity, remove } = useCart();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  const run = async (action) => {
    setBusy(true);
    try {
      await action();
    } catch (err) {
      toast(err.message, "error");
    }
    setBusy(false);
  };

  if (!ready) return <main className="page"><p className="loading">Loading…</p></main>;
  if (!items.length) {
    return (
      <main className="page">
        <Empty title="Your cart is empty" text="Add something from the shop and it will wait for you here." to="/products" action="Shop all products" />
      </main>
    );
  }
  return (
    <main className="page">
      <h1>Your cart</h1>
      <div className="with-summary">
        <ul className="lines">
          {items.map(({ product, quantity }) => (
            <li key={product.id}>
              <ProductImage src={product.imageUrl} />
              <div>
                <Link to={`/products/${product.id}`}>{product.name}</Link>
                <p>{rupees(product.price)} each</p>
                <Quantity name={product.name} value={quantity} max={product.stock} disabled={busy} onChange={(n) => run(() => setQuantity(product, n))} />
              </div>
              <div className="line-end">
                <strong>{rupees(product.price * quantity)}</strong>
                <button className="link danger" disabled={busy} aria-label={`Remove ${product.name}`} onClick={() => run(() => remove(product))}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
        <aside className="summary">
          <h2>Summary</h2>
          <dl>
            <div><dt>{plural(itemCount, "item")}</dt><dd>{rupees(total)}</dd></div>
            <div className="total"><dt>Total</dt><dd>{rupees(total)}</dd></div>
          </dl>
          <Link className="btn sun wide" to="/checkout">Go to checkout</Link>
        </aside>
      </div>
    </main>
  );
}
