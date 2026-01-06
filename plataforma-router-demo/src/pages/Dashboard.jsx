export default function Dashboard({ authUser }) {
  return (
    <div className="card">
      <h1>Dashboard</h1>
      <p>
        Bem-vindo/a, <strong>{authUser?.nome}</strong>!
      </p>
      <small className="muted">
        Esta página só aparece porque a rota está protegida.
      </small>
    </div>
  );
}
