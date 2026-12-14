import type { Metadata } from "next";

// as páginas de usuários são "use client" e não podem exportar metadata,
// então o título da aba fica aqui no layout da pasta
export const metadata: Metadata = {
  title: "Usuários",
};

export default function LayoutUsuarios({ children }: { children: React.ReactNode }) {
  return children;
}
