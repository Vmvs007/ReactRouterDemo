import { useState } from "react";
import NovaTarefa from "./NovaTarefa";
import ListaTarefas from "./ListaTarefas";

export default function GestorTarefas() {
  const [tarefas, setTarefas] = useState([
    "Entregar relatório final",
    "Estudar React",
    "Rever aula de P4",
  ]);

  function adicionarTarefa(novaTarefa) {
    if (novaTarefa.trim() === "") return;
    setTarefas((prev) => [novaTarefa.trim(), ...prev]);
  }

  return (
    <div className="card">
      <NovaTarefa aoAdicionar={adicionarTarefa} />
      <ListaTarefas tarefas={tarefas} />
    </div>
  );
}
