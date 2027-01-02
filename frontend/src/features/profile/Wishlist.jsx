import { Empty } from "../../shared/ui";
import ProductCard from "../products/ProductCard";
import { useWishlist } from "./useWishlist";

export default function Wishlist() {
  const { products } = useWishlist();
  return (
    <>
      <h1>Wishlist</h1>
      {products.length ? (
        <div className="shelf three">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <Empty title="Nothing saved yet" text="Tap the heart on a product to keep it here." to="/products" action="Shop all products" />
      )}
    </>
  );
}
