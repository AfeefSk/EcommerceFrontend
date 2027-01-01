import { Link } from "react-router-dom";
import { rupees } from "../../shared/format";
import ProductImage from "../../shared/ProductImage";
import { Rating } from "../../shared/ui";
import AddToCart from "../cart-checkout/AddToCart";
import WishlistButton from "../profile/WishlistButton";

// A product stands on a shelf, with its price on the shelf edge. Cards sit side by side,
// so the edges join into one long shelf.
export default function ProductCard({ product }) {
  const to = `/products/${product.id}`;
  return (
    <article className="product-card">
      <WishlistButton product={product} />
      <Link to={to} className="stand" tabIndex={-1} aria-hidden="true"><ProductImage src={product.imageUrl} /></Link>
      <div className="edge"><span className="price-tag">{rupees(product.price)}</span></div>
      <div className="product-text">
        <h3><Link to={to}>{product.name}</Link></h3>
        <p>{product.brand}</p>
        <Rating value={product.rating} count={product.reviewCount} />
        <AddToCart product={product} small />
      </div>
    </article>
  );
}
