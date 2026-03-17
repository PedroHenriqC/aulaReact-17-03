import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <>
      <Navbar cartCount={cart.length} />
      <Home addToCart={addToCart} />
    </>
  );
}

export default App;
