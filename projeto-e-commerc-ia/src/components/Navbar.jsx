import { useState } from "react";
import Cart from "./Cart";
import "../CSS/navbar.css";

export default function Navbar({ cart, addToCart, removeFromCart }) {
  const [openCart, setOpenCart] = useState(false);

  return (
    <>
      <nav className="navbar">
        <h1>🎮 GameStore</h1>

        <input className="search" placeholder="Buscar jogos..." />

        <button onClick={() => setOpenCart(true)}>🛒 {cart.length}</button>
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
