import "../CSS/navbar.css";

export default function Navbar({ cartCount }) {
  return (
    <header className="navbar">
      <div className="nav-container">
        <h1 className="logo">MiniStore</h1>

        <input
          type="text"
          placeholder="Buscar produtos..."
          className="search"
        />

        <div className="cart">
          🛒
          {cartCount > 0 && <span>{cartCount}</span>}
        </div>
      </div>
    </header>
  );
}
