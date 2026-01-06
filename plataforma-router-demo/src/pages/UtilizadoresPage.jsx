import { useEffect, useState } from "react";
import { listarUtilizadores } from "../services/usersService";
import CartaoItem from "../components/common/CartaoItem";

export default function UtilizadoresPage() {
  const [utilizadores, setUtilizadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setErro("");
        setLoading(true);
        const data = await listarUtilizadores({ signal: controller.signal });
        setUtilizadores(data);
      } catch (e) {
        if (String(e?.name) !== "AbortError") {
          setErro(e.message || "Erro ao carregar utilizadores.");
        }
      } finally {
        setLoading(false);
      }
    }

    load();

    return () => controller.abort();
  }, []);

  return (
    <div>
      <h1>Utilizadores (mock assíncrono)</h1>

      {loading && <p>A carregar utilizadores...</p>}
      {erro && <div className="alert err">{erro}</div>}

      {!loading && !erro && (
        <div>
          {utilizadores.map((u) => (
            <CartaoItem key={u.id} titulo={u.name} descricao={u.email}>
              <small className="muted">id: {u.id}</small>
            </CartaoItem>
          ))}
        </div>
      )}

      <small className="muted">
        Na próxima aula vamos ativar a API real em <code>usersService.js</code>.
      </small>
    </div>
  );
}
