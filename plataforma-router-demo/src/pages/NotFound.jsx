import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="card">
      <h1>404</h1>
      <p>Essa rota não existe.</p>
      <Link to="/">Voltar ao início</Link>
    </div>
  );
}
