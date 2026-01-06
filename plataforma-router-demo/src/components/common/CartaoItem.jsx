export default function CartaoItem({ titulo, descricao, children }) {
  return (
    <div className="card">
      <h3 style={{ margin: "0 0 6px 0" }}>{titulo}</h3>
      <p style={{ margin: "0 0 10px 0" }}>
        <small className="muted">{descricao}</small>
      </p>
      {children}
    </div>
  );
}
