"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", texto: "Início" },
  { href: "/usuarios", texto: "Usuários" },
  { href: "/sobre", texto: "Sobre" },
];

export default function Navbar() {
  const caminho = usePathname();

  // em /usuarios/3 o link "Usuários" também fica marcado
  function estaAtivo(href: string) {
    if (href === "/") return caminho === "/";
    return caminho.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-zinc-900">
          <span className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-emerald-400 to-teal-600 text-white">
            C
          </span>
          Conecta
        </Link>

        <ul className="flex items-center gap-1 text-sm font-medium">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={estaAtivo(link.href) ? "page" : undefined}
                className={
                  estaAtivo(link.href)
                    ? "rounded-full bg-zinc-900 px-3 py-2 text-white sm:px-4"
                    : "rounded-full px-3 py-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 sm:px-4"
                }
              >
                {link.texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
