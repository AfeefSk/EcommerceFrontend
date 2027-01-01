import { Link, useParams } from "react-router-dom";
import { getProduct } from "../../api/products";
import { rupees } from "../../shared/format";
import ProductImage from "../../shared/ProductImage";
import { useLoad } from "../../shared/useLoad";
import { Loaded, Rating } from "../../shared/ui";
import AddToCart from "../cart-checkout/AddToCart";
import Reviews from "../profile/Reviews";
import WishlistButton from "../profile/WishlistButton";

function Stock({ count }) {
  if (count === 0) return <p className="stock out">Out of stock</p>;
  if (count < 5) return <p className="stock low">Only {count} left</p>;
  return <p className="stock">In stock</p>;
}

export default function ProductDetails() {
  const { id } = useParams();
  const product = useLoad(() => getProduct(id), id);
  return (
    <main className="page">
      <Loaded state={product}>
        {(p) => (
          <>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/products">All products</Link> / <Link to={`/products?category=${p.categoryId}`}>{p.categoryName}</Link>
            </nav>
            <div className="details">
              <div className="details-stand">
                <ProductImage src={p.imageUrl} alt={p.name} />
                <div className="edge"><span className="price-tag big">{rupees(p.price)}</span></div>
              </div>
              <div className="details-text">
                <p>{p.brand}</p>
                <h1>{p.name}</h1>
                <Rating value={p.rating} count={p.reviewCount} />
                <p>{p.description}</p>
                <Stock count={p.stock} />
                <AddToCart product={p} buyNow />
                <WishlistButton product={p} withText />
              </div>
            </div>
            <Reviews productId={p.id} onAdded={product.reload} />
          </>
        )}
      </Loaded>
    </main>
  );
}
