import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { GlassCard } from "../../../components/ui/GlassCard";

interface AuthCenteredLayoutProps {
  maxWidthClass?: string;
  children: ReactNode;
}

export function AuthCenteredLayout({
  maxWidthClass = "max-w-[460px]",
  children,
}: AuthCenteredLayoutProps) {
  return (
    <main className="pilar-surface pilar-grid-bg flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-6">
      <div className="mb-6">
        <Link
          href="/"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
        >
          <BrandLogo />
        </Link>
      </div>
      <GlassCard className={`w-full p-7 sm:p-9 ${maxWidthClass}`}>
        {children}
      </GlassCard>
    </main>
  );
}
