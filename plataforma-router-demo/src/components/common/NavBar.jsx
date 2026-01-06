import { NavLink } from "react-router-dom";

export default function NavBar({ authUser, onLogout }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand">Plataforma • Router Demo</div>

        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Início
        </NavLink>
        <NavLink to="/alunos" className={({ isActive }) => (isActive ? "active" : "")}>
          Alunos
        </NavLink>
        <NavLink to="/tarefas" className={({ isActive }) => (isActive ? "active" : "")}>
          Tarefas
        </NavLink>
        <NavLink to="/utilizadores" className={({ isActive }) => (isActive ? "active" : "")}>
          Utilizadores
        </NavLink>
        <NavLink to="/sobre" className={({ isActive }) => (isActive ? "active" : "")}>
          Sobre
        </NavLink>

        <div className="spacer" />

        {!authUser ? (
          <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
            Login
          </NavLink>
        ) : (
          <div className="row">
            <small className="muted">Sessão: {authUser.nome}</small>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
              Dashboard
            </NavLink>
            <button className="secondary" onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
