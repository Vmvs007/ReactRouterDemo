import { Link } from "react-router-dom";
import CartaoItem from "../components/common/CartaoItem";
import AlunoForm from "../components/alunos/AlunoForm";

export default function AlunosPage({ alunos, onAdicionar, onRemover, onRenomear }) {
  return (
    <div>
      <h1>Alunos</h1>

      <AlunoForm onAdicionar={onAdicionar} />

      {alunos.length === 0 ? (
        <p>Sem alunos ainda. Adiciona o primeiro</p>
      ) : (
        <div>
          {alunos.map((a) => (
            <CartaoItem
              key={a.id}
              titulo={`${a.nome} • ${a.ano}`}
              descricao={a.curso}
            >
              <div className="row">
                <Link to={`/alunos/${a.id}`}>Ver detalhes</Link>
                <button className="secondary" onClick={() => onRenomear(a.id)}>
                  Renomear (demo edit)
                </button>
                <button onClick={() => onRemover(a.id)}>Remover</button>
              </div>
            </CartaoItem>
          ))}
        </div>
      )}

      <p style={{ marginTop: 18 }}>
        <Link to="/registo">Ir para RegistoAluno (form avançado)</Link>
      </p>
    </div>
  );
}
