import { useState } from "react";
import { changeOrderStatus, listAllOrders } from "../../api/orders";
import { rupees, shortDate } from "../../shared/format";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { ConfirmButton, Empty, Loaded, Status } from "../../shared/ui";

const NEXT = {
  PLACED: ["PACKED", "Mark packed"],
  PACKED: ["SHIPPED", "Mark shipped"],
  SHIPPED: ["DELIVERED", "Mark delivered"],
};

export default function AdminOrders() {
  const toast = useToast();
  const orders = useLoad(listAllOrders, "orders");
  const [filter, setFilter] = useState("");

  const move = async (order, status) => {
    try {
      await changeOrderStatus(order.id, status);
      toast(`Order ${order.id} is now ${status.toLowerCase()}`);
      orders.reload();
    } catch (err) {
      toast(err.message, "error");
    }
  };

  return (
    <>
      <div className="row-heading">
        <h1>Orders</h1>
        <label className="sort">
          Show
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All orders</option>
            {["PLACED", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"].map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
          </select>
        </label>
      </div>
      <Loaded state={orders}>
        {(all) => {
          const rows = all.filter((o) => !filter || o.status === filter);
          if (!rows.length) return <Empty title="No orders here" text={filter ? "Choose another status to see more." : "New orders will show up here."} />;
          return (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th className="num">Total</th><th>Payment</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>
                  {rows.map((o) => (
                    <tr key={o.id}>
                      <td>{o.id}<br /><small>{shortDate(o.createdAt)}</small></td>
                      <td>{o.customerName}<br /><small>{o.address.city}</small></td>
                      <td>{o.items.map((i) => <div key={i.productId}>{i.name} × {i.quantity}</div>)}</td>
                      <td className="num">{rupees(o.total)}</td>
                      <td>{o.paymentMethod} <Status value={o.paymentStatus} /></td>
                      <td><Status value={o.status} /></td>
                      <td className="actions">
                        {NEXT[o.status] && <button className="link" onClick={() => move(o, NEXT[o.status][0])}>{NEXT[o.status][1]}</button>}
                        {["PLACED", "PACKED"].includes(o.status) && <ConfirmButton label="Cancel" question="Cancel it?" yes="Cancel order" onConfirm={() => move(o, "CANCELLED")} />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }}
      </Loaded>
    </>
  );
}
