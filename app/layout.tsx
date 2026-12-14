import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Pilar", description: "Belajar STEM 3D interaktif, latihan, dan kuis." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="id"><body>{children}</body></html>);
}