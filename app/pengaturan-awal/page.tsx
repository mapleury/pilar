import { ProtectedRoute } from "@/src/features/auth/components/ProtectedRoute";
import { OnboardingPage } from "@/src/features/auth/pages/OnboardingPage";

export default function PengaturanAwalPage() {
  return (
    <ProtectedRoute>
      <OnboardingPage />
    </ProtectedRoute>
  );
}
