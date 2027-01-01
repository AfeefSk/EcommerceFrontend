import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { pay } from "../../api/cart-checkout";
import { getOrder } from "../../api/orders";
import { rupees } from "../../shared/format";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { Loaded } from "../../shared/ui";

// Stand-in for a real payment provider. It never asks for card or UPI details.
export default function Payment() {
  const { orderId } = useParams();
  const order = useLoad(() => getOrder(orderId), orderId);
  const toast = useToast();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const finish = async (approve) => {
    setBusy(true);
    try {
      await pay(Number(orderId), approve);
      if (!approve) toast("Payment failed. Your order is saved, so you can pay again.", "error");
      navigate(`/account/orders/${orderId}`, { replace: true, state: { placed: approve } });
    } catch (err) {
      toast(err.message, "error");
      setBusy(false);
    }
  };

  return (
    <main className="page narrow">
      <Loaded state={order}>
        {(o) => {
          const payable = o.paymentMethod !== "COD" && o.status !== "CANCELLED" && ["PENDING", "FAILED"].includes(o.paymentStatus);
          if (!payable && !busy) return <Navigate to={`/account/orders/${o.id}`} replace />;
          return (
            <section className="panel pay">
              <h1>Pay {rupees(o.total)}</h1>
              <p>Order {o.id}. This is a test payment and no money moves.</p>
              <button className="btn sun wide" disabled={busy} onClick={() => finish(true)}>Approve payment</button>
              <button className="btn quiet wide" disabled={busy} onClick={() => finish(false)}>Decline payment</button>
            </section>
          );
        }}
      </Loaded>
    </main>
  );
}
