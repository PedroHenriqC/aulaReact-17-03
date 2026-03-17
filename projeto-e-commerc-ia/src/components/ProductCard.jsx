import "../CSS/productCard.css";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <div className="img-box">
        <img src={product.image} alt={product.name} />
      </div>

      <h2>{product.name}</h2>
      <p className="price">R$ {product.price.toFixed(2)}</p>

      <button onClick={() => addToCart(product)}>Adicionar</button>
    </div>
  );
}
