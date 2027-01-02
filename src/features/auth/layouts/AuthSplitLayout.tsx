"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import FaultyTerminal from "../../../../components/ui/FaultyTerminal";
import { BrandLogo } from "../../../components/ui/BrandLogo";
import { PageTransition } from "../../../components/ui/MotionPrimitives";

import { TESTIMONIALS as QUOTES } from "../../../data/testimonials";

function Testimonials() {
  const [i, setI] = useState(0);
  const calm = useReducedMotion();
  useEffect(() => {
    if (calm) return;
    const t = setInterval(() => setI((n) => (n + 1) % QUOTES.length), 5000);
    return () => clearInterval(t);
  }, [calm, i]);
  const q = QUOTES[i];
  return (
    <figure className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur">
      <blockquote className="min-h-[3rem] text-sm font-medium text-slate-800">{q.text}</blockquote>
      <figcaption className="mt-3 flex items-center gap-3 text-xs text-slate-500">
        <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white" style={{ background: q.color }}>{q.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}</span>
        <span className="min-w-0 flex-1"><b className="block text-slate-900">{q.name}</b>{q.role}</span>
        <span className="flex gap-1.5">
          {QUOTES.map((x, n) => (
            <button key={x.name} type="button" aria-label={`Testimoni ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i ? "w-5 bg-[#4E6FE7]" : "w-2 bg-slate-300"}`} />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

interface AuthSplitLayoutProps {
  title: string;
  subtitle: string;
  sideHeadline: string;
  sideDescription: string;
  children: ReactNode;
}

export function AuthSplitLayout({ title, subtitle, sideHeadline, sideDescription, children }: AuthSplitLayoutProps) {
  const calm = useReducedMotion();
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="relative isolate hidden flex-col justify-between overflow-hidden border-r border-slate-200 p-8 lg:flex" style={{ background: "#FFF6EC" }}>
        <div aria-hidden className="absolute inset-0 -z-10 mix-blend-multiply [filter:saturate(2.2)]">
          <FaultyTerminal tint="#4E6FE7" lightMode scale={1.5} pause={!!calm} mouseReact={!calm} pageLoadAnimation={!calm} />
        </div>
        <Link href="/" className="w-fit rounded-2xl bg-white/90 px-3 py-2"><BrandLogo /></Link>
        <div className="max-w-md rounded-3xl bg-white/90 p-5 backdrop-blur">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{sideHeadline}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{sideDescription}</p>
          <p className="mt-3 text-xs text-slate-500">Akun demo: <b>pelajar@pilar.id</b> / <b>pilar1234</b></p>
        </div>
        <div className="max-w-md"><Testimonials /></div>
      </section>
      <section className="flex items-center justify-center px-5 py-8">
        <PageTransition className="w-full max-w-md">
          <Link href="/" className="mb-5 inline-block lg:hidden"><BrandLogo size="sm" /></Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="mb-5 mt-1 text-sm text-slate-600">{subtitle}</p>
          {children}
          <div className="mt-6 lg:hidden"><Testimonials /></div>
        </PageTransition>
      </section>
    </main>
  );
}
