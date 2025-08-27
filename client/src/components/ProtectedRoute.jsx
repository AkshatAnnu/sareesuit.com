import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, admin = false }) {
    const { user, loading } = useAuth();
    if (loading) return <p className="p-6">Loading…</p>;
    if (!user) return <Navigate to="/account" replace />;
    if (admin && !user.isAdmin) return <Navigate to="/" replace />;
    return children;
}
