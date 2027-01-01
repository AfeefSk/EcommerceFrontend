import { Link, useLocation, useParams } from "react-router-dom";
import { cancelOrder, getOrder } from "../../api/orders";
import { rupees, shortDate } from "../../shared/format";
import ProductImage from "../../shared/ProductImage";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { ConfirmButton, Loaded, Status } from "../../shared/ui";

const STEPS = [["PLACED", "Placed"], ["PACKED", "Packed"], ["SHIPPED", "Shipped"], ["DELIVERED", "Delivered"]];
const METHODS = { UPI: "UPI", CARD: "Card", COD: "Cash on delivery" };

function Tracking({ order }) {
  if (order.status === "CANCELLED") return <p className="form-error">This order was cancelled.</p>;
  const doneAt = (step) => order.history.find((entry) => entry.status === step)?.at;
  return (
    <ol className="tracking">
      {STEPS.map(([step, label]) => (
        <li key={step} className={doneAt(step) ? "done" : undefined} aria-current={order.status === step ? "step" : undefined}>
          <strong>{label}</strong>
          <span>{doneAt(step) ? shortDate(doneAt(step)) : "Not yet"}</span>
        </li>
      ))}
    </ol>
  );
}

export default function OrderDetails() {
  const { id } = useParams();
  const placed = useLocation().state?.placed;
  const order = useLoad(() => getOrder(id), id);
  const toast = useToast();

  const cancel = async () => {
    try {
      await cancelOrder(id);
      toast("Order cancelled");
      order.reload();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <Loaded state={order}>
      {(o) => {
        const open = ["PLACED", "PACKED"].includes(o.status);
        const unpaid = o.status !== "CANCELLED" && o.paymentMethod !== "COD" && ["PENDING", "FAILED"].includes(o.paymentStatus);
        return (
          <>
            <Link to="/account/orders">All orders</Link>
            <h1>{placed && open && !unpaid ? "Order placed. Thank you!" : `Order ${o.id}`}</h1>
            <p>Order {o.id}, placed on {shortDate(o.createdAt)}</p>
            <Tracking order={o} />
            {unpaid && (
              <p className="notice">
                {o.paymentStatus === "FAILED" ? "The payment failed." : "This order isn't paid yet."} We pack it after payment.
                <Link className="btn sun small" to={`/pay/${o.id}`}>Pay {rupees(o.total)}</Link>
              </p>
            )}
            <ul className="lines">
              {o.items.map((item) => (
                <li key={item.productId}>
                  <ProductImage src={item.imageUrl} />
                  <div><Link to={`/products/${item.productId}`}>{item.name}</Link><p>{rupees(item.price)} × {item.quantity}</p></div>
                  <strong>{rupees(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
            <div className="facts">
              <div><h2>Deliver to</h2><p>{o.address.fullName}<br />{o.address.addressLine}<br />{o.address.city}, {o.address.state} {o.address.pincode}<br />{o.address.phone}</p></div>
              <div><h2>Payment</h2><p>{METHODS[o.paymentMethod]} <Status value={o.paymentStatus} /></p><p><strong>Total {rupees(o.total)}</strong></p></div>
            </div>
            {open && <ConfirmButton label="Cancel order" question="Cancel this order?" yes="Cancel order" onConfirm={cancel} />}
          </>
        );
      }}
    </Loaded>
  );
}
