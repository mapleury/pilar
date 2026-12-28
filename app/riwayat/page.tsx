import { ProtectedRoute } from "@/src/features/auth/components/ProtectedRoute";
import { ProgressAnalyticsPage } from "@/src/features/analytics/pages/ProgressAnalyticsPage";

export default function RiwayatPage() {
  return (
    <ProtectedRoute>
      <ProgressAnalyticsPage />
    </ProtectedRoute>
  );
}
