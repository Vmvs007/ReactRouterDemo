import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="card">
      <h1>Bem-vind@ à Plataforma de Ensino!</h1>
      <p>
        Esta app é uma demo completa de React Router + fundamentos de React.
      </p>

      <ul>
        <li><Link to="/alunos">Alunos (lista + rota dinâmica)</Link></li>
        <li><Link to="/tarefas">Tarefas (state lifting)</Link></li>
        <li><Link to="/registo">RegistoAluno (form avançado)</Link></li>
        <li><Link to="/utilizadores">Utilizadores (useEffect + serviço “pronto” para API)</Link></li>
        <li><Link to="/login">Login (rota protegida)</Link></li>
      </ul>
    </div>
  );
}
