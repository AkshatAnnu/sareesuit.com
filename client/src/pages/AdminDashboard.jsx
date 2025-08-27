import ProtectedRoute from "../components/ProtectedRoute";

export default function AdminDashboard() {
    return (
        <ProtectedRoute admin>
            <div className="container py-8">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-gray-600">TODO: Product CRUD, Orders, Analytics</p>
            </div>
        </ProtectedRoute>
    );
}
