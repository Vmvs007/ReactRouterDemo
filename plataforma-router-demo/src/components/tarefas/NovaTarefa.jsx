import { useState } from "react";

export default function NovaTarefa({ aoAdicionar }) {
  const [input, setInput] = useState("");

  function submit(e) {
    e.preventDefault();
    aoAdicionar(input);
    setInput("");
  }

  return (
    <form onSubmit={submit} className="row" style={{ marginBottom: 12 }}>
      <input
        type="text"
        placeholder="Nova tarefa"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ flex: 1, minWidth: 220 }}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}
