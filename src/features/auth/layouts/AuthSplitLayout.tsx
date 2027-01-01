import Link from "next/link";
import type { ReactNode } from "react";
import { AuthSolarSystem } from "../../../components/illustrations/AuthSolarSystem";
import { Badge } from "../../../components/ui/Badge";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { GlassCard } from "../../../components/ui/GlassCard";
import { PageTransition } from "../../../components/ui/MotionPrimitives";

interface AuthSplitLayoutProps {
  title: string;
  subtitle: string;
  sideHeadline: string;
  sideDescription: string;
  children: ReactNode;
}

export function AuthSplitLayout({
  title,
  subtitle,
  sideHeadline,
  sideDescription,
  children,
}: AuthSplitLayoutProps) {
  return (
    <main className="pilar-surface pilar-grid-bg flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <PageTransition className="w-full max-w-5xl">
        <GlassCard className="grid w-full overflow-hidden rounded-3xl lg:grid-cols-12">
        <section className="hidden flex-col justify-between border-r border-slate-200/80 bg-slate-50/70 p-10 lg:col-span-5 lg:flex">
          <Link
            href="/"
            className="w-fit rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
          >
            <BrandLogo />
          </Link>

          <div className="my-6 flex flex-col items-center text-center">
            <AuthSolarSystem className="h-56 w-56" />
            <Badge tone="blue" className="mt-4">
              RUANG BELAJAR STEM 3D
            </Badge>
            <h2 className="mt-3 text-xl font-bold text-slate-900">
              {sideHeadline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {sideDescription}
            </p>
          </div>

          <p className="text-xs text-slate-500">
            Akun demo:{" "}
            <span className="font-semibold text-slate-700">pelajar@pilar.id</span> /{" "}
            <span className="font-semibold text-slate-700">pilar1234</span>
          </p>
        </section>

        <section className="p-7 sm:p-10 lg:col-span-7">
          <div className="mb-6 lg:hidden">
            <Link href="/" className="inline-block">
              <BrandLogo size="sm" />
            </Link>
          </div>
          <div className="mb-6 space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="text-sm text-slate-600">{subtitle}</p>
          </div>
          {children}
        </section>
      </GlassCard>
      </PageTransition>
    </main>
  );
}
