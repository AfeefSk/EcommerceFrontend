import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import Header from "./Header";

export function ShopLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Header />
      <Outlet />
      <footer className="site-footer">
        <strong>ShopEase</strong>
        <p>A student team project. Products and prices are samples, and no real orders are taken.</p>
      </footer>
    </>
  );
}

function SideLayout({ label, links }) {
  return (
    <main className="page side-layout">
      <nav aria-label={label}>
        {links.map(([to, text, end]) => <NavLink key={to} to={to} end={end}>{text}</NavLink>)}
      </nav>
      <section><Outlet /></section>
    </main>
  );
}

export const AccountLayout = () => (
  <SideLayout
    label="Your account"
    links={[["/account/orders", "Orders"], ["/account/profile", "Details"], ["/account/addresses", "Addresses"], ["/account/wishlist", "Wishlist"]]}
  />
);

export const AdminLayout = () => (
  <SideLayout
    label="Admin"
    links={[["/admin", "Overview", true], ["/admin/products", "Products"], ["/admin/categories", "Categories"], ["/admin/orders", "Orders"], ["/admin/users", "Users"]]}
  />
);
