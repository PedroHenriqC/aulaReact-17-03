import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import "../CSS/home.css";

export default function Home({ addToCart }) {
  return (
    <div className="home-page">
      {
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      }
    </div>
  );
}
