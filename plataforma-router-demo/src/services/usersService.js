import { MOCK_UTILIZADORES } from "../data/mockUtilizadores";
import { createApiClient } from "./apiClient";

const USE_REMOTE_API = false; // <-- para já NÃO. quando quiseres API real: true
const api = createApiClient({ baseUrl: "https://jsonplaceholder.typicode.com" });

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function listarUtilizadores({ signal } = {}) {
  if (!USE_REMOTE_API) {
    await delay(350);
    return MOCK_UTILIZADORES;
  }

  // Exemplo real (fica “pronto” para quando ativares)
  return api.get("/users", { signal });
}
