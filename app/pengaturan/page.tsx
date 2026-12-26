import { ProtectedRoute } from "@/src/features/auth/components/ProtectedRoute";
import { ProfileSettingsPage } from "@/src/features/profile/pages/ProfileSettingsPage";

export default function PengaturanPage() {
  return (
    <ProtectedRoute>
      <ProfileSettingsPage />
    </ProtectedRoute>
  );
}
