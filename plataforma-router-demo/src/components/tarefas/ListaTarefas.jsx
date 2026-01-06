export default function ListaTarefas({ tarefas }) {
  if (tarefas.length === 0) return <p>Nenhuma tarefa pendente!</p>;

  return (
    <ul style={{ margin: 0, paddingLeft: 18 }}>
      {tarefas.map((t, idx) => (
        <li key={`${t}-${idx}`}>{t}</li>
      ))}
    </ul>
  );
}
