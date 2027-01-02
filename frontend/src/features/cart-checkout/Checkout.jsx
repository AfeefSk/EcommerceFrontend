import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../../api/orders";
import { listAddresses } from "../../api/profile";
import { rupees } from "../../shared/format";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { Empty, Loaded } from "../../shared/ui";
import AddressForm from "../profile/AddressForm";
import { useCart } from "./useCart";

const METHODS = [
  ["UPI", "UPI", "Pay with a test screen"],
  ["CARD", "Card", "Pay with a test screen"],
  ["COD", "Cash on delivery", "Pay when it arrives"],
];

export default function Checkout() {
  const cart = useCart();
  const toast = useToast();
  const navigate = useNavigate();
  const addresses = useLoad(listAddresses, "addresses");
  const [chosen, setChosen] = useState(null);
  const [adding, setAdding] = useState(false);
  const [method, setMethod] = useState("UPI");
  const [busy, setBusy] = useState(false);

  const addressId = chosen ?? addresses.data?.[0]?.id;

  const submit = async () => {
    setBusy(true);
    try {
      const order = await placeOrder(addressId, method);
      navigate(method === "COD" ? `/account/orders/${order.id}` : `/pay/${order.id}`, { replace: true, state: { placed: true } });
      cart.refresh();
    } catch (err) {
      toast(err.message, "error");
      setBusy(false);
    }
  };

  if (!cart.ready) return <main className="page"><p className="loading">Loading…</p></main>;
  if (!cart.items.length && !busy) {
    return <main className="page"><Empty title="Nothing to check out" text="Your cart is empty." to="/products" action="Shop all products" /></main>;
  }
  return (
    <main className="page">
      <h1>Checkout</h1>
      <div className="with-summary">
        <div>
          <section className="step">
            <h2>Deliver to</h2>
            <Loaded state={addresses}>
              {(rows) => (
                <>
                  {rows.map((a) => (
                    <label className="choice" key={a.id}>
                      <input type="radio" name="address" checked={addressId === a.id} onChange={() => setChosen(a.id)} />
                      <span>
                        <strong>{a.fullName}, {a.addressType.toLowerCase()}</strong>
                        {a.addressLine}, {a.city}, {a.state} {a.pincode}
                      </span>
                    </label>
                  ))}
                  {adding || !rows.length ? (
                    <AddressForm
                      onCancel={rows.length ? () => setAdding(false) : undefined}
                      onSaved={(address) => { setAdding(false); setChosen(address.id); addresses.reload(); }}
                    />
                  ) : (
                    <button className="link" onClick={() => setAdding(true)}>Add another address</button>
                  )}
                </>
              )}
            </Loaded>
          </section>
          <section className="step">
            <h2>Pay with</h2>
            {METHODS.map(([value, label, note]) => (
              <label className="choice" key={value}>
                <input type="radio" name="method" checked={method === value} onChange={() => setMethod(value)} />
                <span><strong>{label}</strong>{note}</span>
              </label>
            ))}
          </section>
        </div>
        <aside className="summary">
          <h2>Your order</h2>
          <dl>
            {cart.items.map(({ product, quantity }) => (
              <div key={product.id}><dt>{product.name} × {quantity}</dt><dd>{rupees(product.price * quantity)}</dd></div>
            ))}
            <div className="total"><dt>Total</dt><dd>{rupees(cart.total)}</dd></div>
          </dl>
          <button className="btn sun wide" disabled={busy || !addressId} onClick={submit}>Place order</button>
          {!addressId && <p>Add an address to place the order.</p>}
        </aside>
      </div>
    </main>
  );
}
