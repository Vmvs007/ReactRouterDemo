import { Link } from "react-router-dom";

export default function AcessoNegado() {
  return (
    <div className="card">
      <h1>Acesso negado</h1>
      <p>Tens de fazer login para entrares no dashboard.</p>
      <Link to="/login">Ir para Login</Link>
    </div>
  );
}
