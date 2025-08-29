import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  console.log("ProtectedRoute check → user:", user); // 👀 debug log

  if (!user) {
    console.log("⛔ No user → redirecting to login");
    return <Navigate to="/login" replace />;
  }

  console.log("✅ User found → allowing access");
  return children;
}
