import type { Metadata } from "next";
import "./globals.css";
import "../src/index.css";
import { AuthProvider } from "@/src/features/auth/context/AuthContext";

export const metadata: Metadata = {
  title: "Pilar · Ruang Belajar STEM 3D",
  description:
    "Kuasai Matematika, Fisika & Kimia dalam Ruang Belajar 3D interaktif dan persiapan TKA.",
  icons: {
    icon: "/assets/logo-pilar.svg",
    shortcut: "/assets/logo-pilar.svg",
    apple: "/assets/logo-pilar.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
