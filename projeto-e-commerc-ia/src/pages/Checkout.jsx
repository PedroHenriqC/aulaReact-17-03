export default function Checkout({ cart }) {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div>
      <h1>Checkout</h1>

      {cart.map((item) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <p>R$ {item.price}</p>
        </div>
      ))}

      <h2>Total: R$ {subtotal.toFixed(2)}</h2>
    </div>
  );
}
