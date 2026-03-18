import "../CSS/cart.css";
import { useNavigate } from "react-router-dom";

export default function Cart({ cart, closeCart, addToCart, removeFromCart }) {
  const navigate = useNavigate(); // 🔥 navegação correta

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const frete = subtotal > 300 ? 0 : 20;
  const total = subtotal + frete;

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <div className="cart-box" onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}
        <div className="cart-header">
          <h2>🛒 Carrinho</h2>
          <button onClick={closeCart}>✖</button>
        </div>

        {/* ITEMS */}
        <div className="cart-items">
          {cart.length === 0 && <p>Carrinho vazio</p>}

          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />

              <div className="info">
                <p>{item.name}</p>
                <span>R$ {item.price.toFixed(2)}</span>

                <div className="qty">
                  <button onClick={() => removeFromCart(item)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => addToCart(item)}>+</button>
                </div>
              </div>

              <p className="item-total">
                R$ {(item.price * item.qty).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="cart-footer">
          <div className="line">
            <span>Subtotal</span>
            <span>R$ {subtotal.toFixed(2)}</span>
          </div>

          <div className="line">
            <span>Frete</span>
            <span>{frete === 0 ? "Grátis" : `R$ ${frete}`}</span>
          </div>

          <div className="total">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>

          {/* 🔥 BOTÃO CORRIGIDO */}
          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
}
