import { Link } from "react-router-dom";
import { listCategories, listProducts } from "../../api/products";
import { rupees } from "../../shared/format";
import ProductImage from "../../shared/ProductImage";
import { useLoad } from "../../shared/useLoad";
import { Loaded } from "../../shared/ui";
import ProductCard from "./ProductCard";

const loadHome = async () => {
  const [products, categories] = await Promise.all([listProducts(), listCategories()]);
  return { products, categories };
};

export default function Home() {
  const home = useLoad(loadHome, "home");
  return (
    <main>
      <section className="hero">
        <div className="hero-text">
          <h1>Big deals. Better shopping.</h1>
          <p>Phones, fashion, kitchen and sports, with the price on every shelf.</p>
          <Link className="btn sun" to="/products">Shop all products</Link>
        </div>
        <div className="hero-shelf">
          {home.data?.products.slice(0, 8).map((p) => (
            <Link key={p.id} to={`/products/${p.id}`}>
              <ProductImage src={p.imageUrl} alt={p.name} />
              <span className="price-tag">{rupees(p.price)}</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="page">
        <Loaded state={home}>
          {({ products, categories }) => (
            <>
              <h2>Shop by category</h2>
              <div className="categories">
                {categories.map((category) => {
                  const inside = products.filter((p) => p.categoryId === category.id);
                  return (
                    <Link key={category.id} to={`/products?category=${category.id}`}>
                      <ProductImage src={inside[0]?.imageUrl} />
                      <span>{category.name}</span>
                    </Link>
                  );
                })}
              </div>
              <div className="row-heading">
                <h2>Top rated</h2>
                <Link to="/products?sort=rating">See all</Link>
              </div>
              <div className="shelf">
                {[...products].filter((p) => p.stock > 0).sort((a, b) => b.rating - a.rating).slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </>
          )}
        </Loaded>
      </div>
    </main>
  );
}
