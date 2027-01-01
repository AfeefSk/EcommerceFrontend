import { Link } from "react-router-dom";
import { listOrders } from "../../api/orders";
import { plural, rupees, shortDate } from "../../shared/format";
import ProductImage from "../../shared/ProductImage";
import { useLoad } from "../../shared/useLoad";
import { Empty, Loaded, Status } from "../../shared/ui";

export default function Orders() {
  const orders = useLoad(listOrders, "orders");
  return (
    <>
      <h1>Your orders</h1>
      <Loaded state={orders}>
        {(rows) => rows.length ? (
          <ul className="order-list">
            {rows.map((o) => (
              <li key={o.id}>
                <Link to={`/account/orders/${o.id}`}>
                  <span className="thumbs">{o.items.slice(0, 3).map((i) => <ProductImage key={i.productId} src={i.imageUrl} />)}</span>
                  <span><strong>Order {o.id}</strong>{shortDate(o.createdAt)}, {plural(o.items.reduce((n, i) => n + i.quantity, 0), "item")}</span>
                  <strong>{rupees(o.total)}</strong>
                  <Status value={o.status} />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Empty title="No orders yet" text="Orders you place will show up here, with their delivery status." to="/products" action="Shop all products" />
        )}
      </Loaded>
    </>
  );
}
