import { ProtectedRoute } from "@/src/features/auth/components/ProtectedRoute";
import { LearningResourcesPage } from "@/src/features/resources/pages/LearningResourcesPage";

export default function RumusVideoPage() {
  return (
    <ProtectedRoute>
      <LearningResourcesPage />
    </ProtectedRoute>
  );
}
