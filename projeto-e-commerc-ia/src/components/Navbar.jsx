import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cart from "./Cart";
import "../CSS/navbar.css";

export default function Navbar({ cart, addToCart, removeFromCart }) {
  const [openCart, setOpenCart] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <nav className="navbar">
        {/* LOGO */}
        <h1 onClick={() => navigate("/")}>🎮 GameStore</h1>

        {/* SEARCH */}
        <input className="search" placeholder="Buscar jogos..." />

        {/* ACTIONS */}
        <div className="actions">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/register")}>Criar conta</button>

          <button onClick={() => setOpenCart(true)}>
            🛒 <span>{cart.length}</span>
          </button>
        </div>
      </nav>

      {openCart && (
        <Cart
          cart={cart}
          closeCart={() => setOpenCart(false)}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
        />
      )}
    </>
  );
}
