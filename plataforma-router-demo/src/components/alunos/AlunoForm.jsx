import { useState } from "react";

export default function AlunoForm({ onAdicionar }) {
  const [nome, setNome] = useState("");
  const [curso, setCurso] = useState("");
  const [ano, setAno] = useState("1.º");

  function submit(e) {
    e.preventDefault();
    if (!nome.trim() || !curso.trim()) return;

    onAdicionar({
      id: Date.now(),
      nome: nome.trim(),
      curso: curso.trim(),
      ano,
    });

    setNome("");
    setCurso("");
    setAno("1.º");
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3 style={{ marginTop: 0 }}>Adicionar aluno</h3>
      <div className="row">
        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          placeholder="Curso"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        />
        <select value={ano} onChange={(e) => setAno(e.target.value)}>
          <option value="1.º">1.º</option>
          <option value="2.º">2.º</option>
          <option value="3.º">3.º</option>
        </select>
        <button type="submit">Adicionar</button>
      </div>
      <small className="muted">
        (Isto treina useState + form controlado simples + spread no estado do pai.)
      </small>
    </form>
  );
}
