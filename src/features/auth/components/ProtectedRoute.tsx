"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/masuk");
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return (
      <main className="pilar-surface flex min-h-screen items-center justify-center px-4">
        <p className="text-sm font-medium text-slate-500">
          Memuat sesi akun...
        </p>
      </main>
    );
  }

  return <>{children}</>;
}
