import { useState } from "react";
import { LogOut, Search, ShoppingCart, User } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { listCategories } from "../api/products";
import { useLoad } from "../shared/useLoad";
import { useAuth } from "../features/auth-users/auth";
import { useCart } from "../features/cart-checkout/useCart";

function SearchBox({ initial }) {
  const [text, setText] = useState(initial);
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    const search = text.trim();
    navigate(search ? `/products?search=${encodeURIComponent(search)}` : "/products");
  };
  return (
    <form className="search" role="search" onSubmit={submit}>
      <input type="search" aria-label="Search products" placeholder="Search products and brands" value={text} onChange={(e) => setText(e.target.value)} />
      <button aria-label="Search"><Search size={20} /></button>
    </form>
  );
}

export default function Header() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const categories = useLoad(listCategories, pathname.startsWith("/admin") ? "admin" : "shop");
  const admin = user?.role === "ADMIN";
  const search = params.get("search") ?? "";

  return (
    <header className="site-header">
      <div className="bar">
        <Link to="/" className="logo">ShopEase</Link>
        <SearchBox key={search} initial={search} />
        <nav className="tools" aria-label="Account">
          {user ? (
            <>
              <Link to={admin ? "/admin" : "/account"}><User size={20} aria-hidden="true" /><span>{admin ? "Admin" : user.fullName.split(" ")[0]}</span></Link>
              <button onClick={() => { logout(); navigate("/"); }}><LogOut size={20} aria-hidden="true" /><span>Log out</span></button>
            </>
          ) : (
            <Link to="/login"><User size={20} aria-hidden="true" /><span>Log in</span></Link>
          )}
          {!admin && (
            <Link to="/cart" aria-label={`Cart, ${itemCount} items`}>
              <ShoppingCart size={20} aria-hidden="true" /><span>Cart</span>{itemCount > 0 && <b>{itemCount}</b>}
            </Link>
          )}
        </nav>
      </div>
      {!pathname.startsWith("/admin") && (
        <nav className="category-bar" aria-label="Categories">
          <Link to="/products">All</Link>
          {categories.data?.map((c) => (
            <Link key={c.id} to={`/products?category=${c.id}`} className={params.get("category") === String(c.id) ? "active" : undefined}>{c.name}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
