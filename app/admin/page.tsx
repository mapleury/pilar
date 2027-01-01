import { AdminDashboardPage } from "@/src/features/admin/pages/AdminDashboardPage";
import { ProtectedRoute } from "@/src/features/auth/components/ProtectedRoute";

export default function AdminPage() {
  return (
    <ProtectedRoute>
      <AdminDashboardPage />
    </ProtectedRoute>
  );
}
