import ProductCard from "../ProductCard/ProductCard";
import { products } from "../../data/products";
import "./Trending.css";

function Trending() {
  // Show first 6 products from local dataset as a quick trending showcase
  const trending = products.slice(0, 6);

  return (
    <section className="trending">
      <div className="section-header">
        <p>Trending</p>
        <h2>Popular picks right now</h2>
      </div>

      <div className="trending-grid">
        {trending.map((p, i) => (
          <ProductCard key={p.id} product={{ ...p, _id: p.id }} />
        ))}
      </div>
    </section>
  );
}

export default Trending;
