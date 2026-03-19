import { useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/auth.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    console.log(username, password);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>
        <p>coloque seu nome de usuário e sua senha</p>

        <form onSubmit={handleLogin}>
          <div className="text-center">
            <img
              src="/img/MPSS_Mario.webp"
              className="profile-img"
              alt="profile"
            />
          </div>

          <input
            type="text"
            placeholder="Nome de usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

          <span>
            Não tem uma conta? <Link to="/register">Criar uma Conta</Link>
          </span>
        </form>
      </div>
    </div>
  );
}
