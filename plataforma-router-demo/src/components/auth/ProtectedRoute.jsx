import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ authUser, children }) {
  if (!authUser) {
    return <Navigate to="/acesso-negado" replace />;
  }
  return children;
}
