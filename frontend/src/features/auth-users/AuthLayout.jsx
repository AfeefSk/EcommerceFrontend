import ProductImage from "../../shared/ProductImage";

export default function AuthLayout({ title, intro, children }) {
  return (
    <main className="auth">
      <section className="auth-form">
        <h1>{title}</h1>
        <p>{intro}</p>
        {children}
      </section>
      <div className="auth-shelf" aria-hidden="true">
        <div><ProductImage src="/products/backpack.svg" /><ProductImage src="/products/camera.svg" /></div>
        <div><ProductImage src="/products/running-shoes.svg" /><ProductImage src="/products/speaker.svg" /></div>
      </div>
    </main>
  );
}
