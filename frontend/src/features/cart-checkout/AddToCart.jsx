import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../shared/toast";
import { useAuth } from "../auth-users/auth";
import { useCart } from "./useCart";

export default function AddToCart({ product, small, buyNow }) {
  const { user } = useAuth();
  const { add, items } = useCart();
  const toast = useToast();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  if (user?.role === "ADMIN") return null;
  if (product.stock === 0) return <button className={`btn quiet ${small ? "small" : ""}`} disabled>Out of stock</button>;

  const run = async (action) => {
    setBusy(true);
    try {
      await action();
    } catch (err) {
      toast(err.message, "error");
    }
    setBusy(false);
  };

  return (
    <div className="buy">
      <button
        className={`btn ${small ? "small" : ""}`} disabled={busy}
        aria-label={`Add ${product.name} to cart`}
        onClick={() => run(async () => { await add(product); toast(`Added ${product.name} to your cart`); })}
      >
        Add to cart
      </button>
      {buyNow && (
        <button
          className="btn sun" disabled={busy}
          onClick={() => run(async () => {
            if (!items.some((item) => item.product.id === product.id)) await add(product);
            navigate("/checkout");
          })}
        >
          Buy now
        </button>
      )}
    </div>
  );
}
