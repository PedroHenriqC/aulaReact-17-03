import { useState } from "react";
import "../CSS/checkout.css";

export default function Checkout({ cart }) {
  console.log("CHECKOUT RENDERIZOU");
  const [cupom, setCupom] = useState("");
  const [frete, setFrete] = useState(0);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const desconto = cupom === "DEV10" ? subtotal * 0.1 : 0;

  const total = subtotal - desconto + frete;

  function calcularFrete() {
    setFrete(subtotal > 300 ? 0 : 25);
  }

  return (
    <div className="checkout-container">
      {/* 🛒 PRODUTOS */}
      <div className="checkout-left">
        <h2>Seu Carrinho</h2>

        {cart.length === 0 && <p>Carrinho vazio</p>}

        {cart.map((item) => (
          <div key={item.id} className="checkout-item">
            <img src={item.image} alt={item.name} />

            <div className="info">
              <p>{item.name}</p>
              <span>R$ {item.price.toFixed(2)}</span>

              <div className="qty">
                <button>-</button>
                <span>{item.qty}</span>
                <button>+</button>
              </div>
            </div>

            <div className="total-item">
              R$ {(item.price * item.qty).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      {/* 💳 RESUMO */}
      <div className="checkout-right">
        <h2>Resumo do Pedido</h2>

        {/* CUPOM */}
        <div className="box">
          <input
            placeholder="Inserir cupom"
            value={cupom}
            onChange={(e) => setCupom(e.target.value)}
          />
        </div>

        {/* FRETE */}
        <div className="box">
          <input placeholder="Digite seu CEP" />
          <button onClick={calcularFrete}>Calcular</button>
        </div>

        {/* VALORES */}
        <div className="line">
          <span>Subtotal</span>
          <span>R$ {subtotal.toFixed(2)}</span>
        </div>

        <div className="line">
          <span>Desconto</span>
          <span>- R$ {desconto.toFixed(2)}</span>
        </div>

        <div className="line">
          <span>Frete</span>
          <span>{frete === 0 ? "Grátis" : `R$ ${frete}`}</span>
        </div>

        <div className="total">
          <span>Total</span>
          <span>R$ {total.toFixed(2)}</span>
        </div>

        <button className="finalizar">Finalizar Compra</button>
      </div>
    </div>
  );
}
