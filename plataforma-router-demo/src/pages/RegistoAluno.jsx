import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function validarEmail(email) {
  return email.includes("@") && email.includes(".");
}

export default function RegistoAluno({ onRegistoSucesso }) {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    curso: "",
    ano: "1.º",
    termos: false,
  });

  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");

  const isValid = useMemo(() => Object.keys(erros).length === 0, [erros]);

  function setField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validar() {
    const e = {};
    if (!form.nome.trim()) e.nome = "Nome é obrigatório.";
    if (!form.email.trim()) e.email = "Email é obrigatório.";
    else if (!validarEmail(form.email)) e.email = "Email inválido.";
    if (!form.curso.trim()) e.curso = "Curso é obrigatório.";
    if (!form.termos) e.termos = "Tens de aceitar os termos.";
    return e;
  }

  function submit(ev) {
    ev.preventDefault();
    setMensagem("");

    const e = validar();
    setErros(e);

    if (Object.keys(e).length > 0) return;

    const novoAluno = {
      id: Date.now(),
      nome: form.nome.trim(),
      curso: form.curso.trim(),
      ano: form.ano,
    };

    onRegistoSucesso?.(novoAluno);
    setMensagem("Registo completo com sucesso ✅");

    setForm({ nome: "", email: "", curso: "", ano: "1.º", termos: false });
  }

  return (
    <div>
      <h1>Registo de Aluno</h1>

      <form className="card" onSubmit={submit}>
        <div className="row">
          <input
            placeholder="Nome completo"
            value={form.nome}
            onChange={(e) => setField("nome", e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
          />
        </div>

        <div className="row">
          <input
            placeholder="Curso"
            value={form.curso}
            onChange={(e) => setField("curso", e.target.value)}
          />

          <select value={form.ano} onChange={(e) => setField("ano", e.target.value)}>
            <option value="1.º">1.º</option>
            <option value="2.º">2.º</option>
            <option value="3.º">3.º</option>
          </select>
        </div>

        <div className="row">
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="checkbox"
              checked={form.termos}
              onChange={(e) => setField("termos", e.target.checked)}
            />
            Aceito os termos de uso
          </label>
          <button type="submit">Registar</button>
        </div>

        {/* Erros específicos */}
        {Object.keys(erros).length > 0 && (
          <div className="alert err">
            <strong>Corrige isto:</strong>
            <ul style={{ margin: "8px 0 0 18px" }}>
              {Object.entries(erros).map(([k, v]) => (
                <li key={k}>{v}</li>
              ))}
            </ul>
          </div>
        )}

        {mensagem && (
          <div className="alert ok">
            {mensagem} {!isValid ? null : <span> (aluno também foi adicionado à lista)</span>}
          </div>
        )}
      </form>

      <Link to="/alunos">Voltar à lista de alunos</Link>
    </div>
  );
}
