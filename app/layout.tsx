import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "@/components/Navbar";
import Rodape from "@/components/Rodape";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Conecta",
    template: "%s | Conecta",
  },
  description: "Pequeno sistema de usuários feito com Next.js, useState, useEffect e rotas.",
};

// o layout fica em volta de todas as páginas, então a Navbar
// não é recriada quando a gente troca de rota
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-800 antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
