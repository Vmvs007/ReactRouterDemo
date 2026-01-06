import { useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import NavBar from "./components/common/NavBar";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import AlunosPage from "./pages/AlunosPage";
import AlunoDetalhe from "./pages/AlunoDetalhe";
import RegistoAluno from "./pages/RegistoAluno";
import GestorTarefasPage from "./pages/GestorTarefasPage";
import UtilizadoresPage from "./pages/UtilizadoresPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AcessoNegado from "./pages/AcessoNegado";
import NotFound from "./pages/NotFound";

import { MOCK_ALUNOS_INICIAIS } from "./data/mockAlunos";

export default function App() {
  // Arrays de objetos (add/remove/edit) + props entre páginas
  const [alunos, setAlunos] = useState(MOCK_ALUNOS_INICIAIS);

  // Auth simples (para demo de rota protegida)
  const [authUser, setAuthUser] = useState(null);

  const alunosById = useMemo(() => {
    const map = new Map();
    alunos.forEach((a) => map.set(String(a.id), a));
    return map;
  }, [alunos]);

  function adicionarAluno(novoAluno) {
    setAlunos((prev) => [novoAluno, ...prev]);
  }

  function removerAluno(id) {
    setAlunos((prev) => prev.filter((a) => a.id !== id));
  }

  function renomearAluno(id) {
    // exemplo simples de "editar" com .map()
    setAlunos((prev) =>
      prev.map((a) => (a.id === id ? { ...a, nome: `${a.nome} (editado)` } : a))
    );
  }

  function logout() {
    setAuthUser(null);
  }

  return (
    <div className="app">
      <NavBar authUser={authUser} onLogout={logout} />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />

          <Route
            path="/alunos"
            element={
              <AlunosPage
                alunos={alunos}
                onAdicionar={adicionarAluno}
                onRemover={removerAluno}
                onRenomear={renomearAluno}
              />
            }
          />

          <Route
            path="/alunos/:id"
            element={<AlunoDetalhe alunosById={alunosById} />}
          />

          <Route
            path="/registo"
            element={<RegistoAluno onRegistoSucesso={adicionarAluno} />}
          />

          <Route path="/tarefas" element={<GestorTarefasPage />} />

          <Route path="/utilizadores" element={<UtilizadoresPage />} />

          <Route
            path="/login"
            element={<Login authUser={authUser} onLogin={setAuthUser} />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute authUser={authUser}>
                <Dashboard authUser={authUser} />
              </ProtectedRoute>
            }
          />

          <Route path="/acesso-negado" element={<AcessoNegado />} />

          {/* redirect opcional */}
          <Route path="/inicio" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
