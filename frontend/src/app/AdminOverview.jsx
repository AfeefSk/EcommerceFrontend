import { Link } from "react-router-dom";
import { listUsers } from "../api/auth-users";
import { listAllOrders } from "../api/orders";
import { listProducts } from "../api/products";
import { useLoad } from "../shared/useLoad";
import { Loaded } from "../shared/ui";

const load = async () => {
  const [products, orders, users] = await Promise.all([listProducts(), listAllOrders(), listUsers()]);
  return { products, orders, users };
};

export default function AdminOverview() {
  const overview = useLoad(load, "overview");
  return (
    <>
      <h1>Store overview</h1>
      <Loaded state={overview}>
        {({ products, orders, users }) => {
          const low = products.filter((p) => p.stock < 5);
          const figures = [
            ["/admin/orders", orders.filter((o) => o.status === "PLACED").length, "orders to pack"],
            ["/admin/orders", orders.filter((o) => o.status === "PACKED").length, "orders to ship"],
            ["/admin/products", products.length, "products on sale"],
            ["/admin/users", users.filter((u) => u.role === "CUSTOMER").length, "customers"],
          ];
          return (
            <>
              <div className="figures">
                {figures.map(([to, count, label]) => <Link key={label} to={to}><strong>{count}</strong>{label}</Link>)}
              </div>
              <div className="row-heading"><h2>Running low</h2><Link to="/admin/products">Update stock</Link></div>
              {low.length ? (
                <ul className="list">
                  {low.map((p) => <li key={p.id}><strong>{p.name}</strong><span className="stock low">{p.stock ? `${p.stock} left` : "Out of stock"}</span></li>)}
                </ul>
              ) : <p>Every product has 5 or more in stock.</p>}
            </>
          );
        }}
      </Loaded>
    </>
  );
}
