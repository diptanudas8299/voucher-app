import { Navigate } from "react-router-dom";
import { useAuthStore } from "../features/auth/authStore";

export default function ProtectedRoute({ children }) {
  const { user } = useAuthStore();

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
}