import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";

export default function AlunoDetalhe({ alunosById }) {
  const { id } = useParams();

  const aluno = useMemo(() => {
    return alunosById.get(String(id)) || null;
  }, [alunosById, id]);

  if (!aluno) {
    return (
      <div className="card">
        <h1>Aluno não encontrado</h1>
        <p>
          Não existe nenhum aluno com ID <strong>{id}</strong>.
        </p>
        <Link to="/alunos">Voltar à lista</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Detalhes do Aluno</h1>
      <p><strong>ID:</strong> {aluno.id}</p>
      <p><strong>Nome:</strong> {aluno.nome}</p>
      <p><strong>Curso:</strong> {aluno.curso}</p>
      <p><strong>Ano:</strong> {aluno.ano}</p>

      <div className="row">
        <Link to="/alunos">Voltar</Link>
      </div>
    </div>
  );
}
