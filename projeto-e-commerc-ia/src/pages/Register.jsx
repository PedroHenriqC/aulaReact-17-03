import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/auth.css";

export default function Register() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const currentYear = new Date().getFullYear();
  const [countries, setCountries] = useState([]);

  function isEmailValid(email) {
    return email?.includes("@");
  }

  function getPasswordStrength(password) {
    if (!password) return "";
    if (password.length < 6) return "Fraca 😬";
    if (password.length < 10) return "Média 😐";
    return "Forte 💪";
  }

  useEffect(() => {
    async function fetchCountries() {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,cca2",
        );
        const data = await res.json();

        const formatted = data
          .map((c) => ({
            name: c.name.common,
            code: c.cca2,
          }))
          .sort((a, b) => a.name.localeCompare(b.name));

        setCountries(formatted);
      } catch (error) {
        console.error("Erro ao buscar países:", error);
      }
    }

    fetchCountries();
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Preencha todos os campos");
      return;
    }

    if (!isEmailValid(form.email)) {
      alert("Email inválido");
      return;
    }

    if (form.email !== form.confirmEmail) {
      alert("Emails não coincidem");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Senhas não coincidem");
      return;
    }

    if (!form.termos) {
      alert("Aceite os termos");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      console.log("Cadastro válido", form);
      setLoading(false);
    }, 2000);
  }

  return (
    <div className="auth-page">
      <div className="auth-card large">
        <h2>Registro</h2>
        <p>Cadastre-se com seu e-mail e senha</p>

        <form onSubmit={handleSubmit}>
          <input name="cpf" placeholder="CPF" onChange={handleChange} />

          {/* EMAIL */}
          <input
            name="email"
            placeholder="E-mail"
            onChange={handleChange}
            className={form.email && !isEmailValid(form.email) ? "error" : ""}
          />

          <input
            name="confirmEmail"
            placeholder="Confirmar E-mail"
            onChange={handleChange}
          />

          <div className="group">
            <div className="row">
              <input
                type="password"
                name="password"
                placeholder="Senha"
                onChange={handleChange}
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirmar senha"
                onChange={handleChange}
              />
            </div>

            {/* 🔥 FORÇA DA SENHA */}
            <p className="password-strength">
              {getPasswordStrength(form.password)}
            </p>

            <div className="row">
              <input name="nome" placeholder="Nome" onChange={handleChange} />
              <input
                name="sobrenome"
                placeholder="Sobrenome"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row">
            <select name="pais" onChange={handleChange} defaultValue="">
              <option value="" disabled>
                Selecione um país
              </option>

              {countries.map((country) => (
                <option key={country.code} value={country.name}>
                  {country.name}
                </option>
              ))}
            </select>

            <select name="mes" onChange={handleChange}>
              <option>Janeiro</option>
              <option>Fevereiro</option>
              <option>Março</option>
              <option>Abril</option>
              <option>Maio</option>
              <option>Junho</option>
              <option>Julho</option>
              <option>Agosto</option>
              <option>Setembro</option>
              <option>Outubro</option>
              <option>Novembro</option>
              <option>Dezembro</option>
            </select>

            <select name="ano" onChange={handleChange}>
              {Array.from({ length: currentYear - 1900 + 1 }, (_, i) => {
                const year = currentYear - i;
                return <option key={year}>{year}</option>;
              })}
            </select>
          </div>

          <select name="sexo" onChange={handleChange}>
            <option>Masculino</option>
            <option>Feminino</option>
          </select>

          {/* 🔥 TERMOS COM SCROLL */}
          <div className="terms">
            <p className="terms-title">Confirme seu consentimento:</p>

            <div className="terms-section">
              <strong>Marketing</strong>
              <p>Receber ofertas e novidades.</p>

              <label>
                <input
                  type="radio"
                  name="marketing"
                  value="sim"
                  onChange={handleChange}
                />
                Sim
              </label>

              <label>
                <input
                  type="radio"
                  name="marketing"
                  value="nao"
                  onChange={handleChange}
                />
                Não
              </label>
            </div>

            <div className="terms-check">
              <label>
                <input type="checkbox" name="termos" onChange={handleChange} />
                Aceito os termos
              </label>
            </div>
          </div>

          {/* 🔥 BOTÃO COM LOADING */}
          <button type="submit" disabled={loading}>
            {loading ? "Criando..." : "Criar Conta"}
          </button>

          <span>
            Já tem conta? <Link to="/login">Fazer Login</Link>
          </span>
        </form>
      </div>
    </div>
  );
}
