import { ProtectedRoute } from "@/src/features/auth/components/ProtectedRoute";
import { CommunityPage } from "@/src/features/community/pages/CommunityPage";

export default function KomunitasPage() {
  return (
    <ProtectedRoute>
      <CommunityPage />
    </ProtectedRoute>
  );
}
