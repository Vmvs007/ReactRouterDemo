import { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { MOCK_AUTH_USERS } from "../data/mockAuthUsers";

function validarEmail(email) {
  return email.includes("@") && email.includes(".");
}

export default function Login({ authUser, onLogin }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const jaAutenticado = useMemo(() => Boolean(authUser), [authUser]);
  if (jaAutenticado) return <Navigate to="/dashboard" replace />;

  function submit(e) {
    e.preventDefault();
    setErro("");

    if (!email || !senha) return setErro("Todos os campos são obrigatórios.");
    if (!validarEmail(email)) return setErro("Email inválido.");
    if (senha.length < 6) return setErro("A senha deve ter pelo menos 6 caracteres.");

    const user = MOCK_AUTH_USERS.find(
      (u) => u.email === email && u.password === senha
    );

    if (!user) return setErro("Credenciais inválidas.");

    onLogin({ nome: user.nome, email: user.email });
    navigate("/dashboard");
  }

  return (
    <div>
      <h1>Login</h1>

      <form className="card" onSubmit={submit}>
        <div className="row">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <button type="submit">Entrar</button>
        </div>

        {erro && <div className="alert err">{erro}</div>}

        <small className="muted">
          Contas demo: vitor@demo.pt / 123456 ou ana@demo.pt / 123456
        </small>
      </form>
    </div>
  );
}
