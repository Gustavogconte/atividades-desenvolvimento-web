"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Avatar from "./Avatar";
import EtiquetaArea from "./EtiquetaArea";
import { usuariosMock } from "@/dados/usuarios";

// card da página inicial que troca de usuário sozinho a cada 4 segundos
export default function Destaque() {
  const [indice, setIndice] = useState(0);
  const usuario = usuariosMock[indice];

  // toda vez que o indice muda, agenda a próxima troca.
  // o cleanup cancela o timer anterior, senão clicar numa bolinha
  // deixaria dois timers rodando ao mesmo tempo
  useEffect(() => {
    const timer = setTimeout(() => {
      setIndice((indice + 1) % usuariosMock.length);
    }, 4000);

    return () => clearTimeout(timer);
  }, [indice]);

  return (
    <div className="relative isolate">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-br from-emerald-200/70 via-sky-100 to-transparent blur-2xl" />

      <Link
        href={`/usuarios/${usuario.id}`}
        className="block overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-zinc-200 transition hover:-translate-y-1"
      >
        <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-4">
          <p className="text-sm font-semibold text-zinc-500">Em destaque</p>
          <EtiquetaArea area={usuario.area} />
        </div>

        {/* com o key o bloco é recriado a cada troca, aí a animação roda de novo */}
        <div key={usuario.id} className="flex min-h-44 animate-aparecer items-center gap-5 p-6">
          <Avatar nome={usuario.nome} area={usuario.area} grande />
          <div>
            <p className="text-xl font-bold text-zinc-900">{usuario.nome}</p>
            <p className="text-zinc-600">{usuario.cargo}</p>
            <p className="mt-1 text-sm text-zinc-500">{usuario.cidade}</p>
          </div>
        </div>

        <div className="h-1 bg-zinc-100">
          <div key={usuario.id} className="h-full animate-progresso bg-emerald-500" />
        </div>
      </Link>

      <div className="mt-5 flex justify-center gap-2">
        {usuariosMock.map((u, i) => (
          <button
            key={u.id}
            type="button"
            onClick={() => setIndice(i)}
            aria-label={`Mostrar ${u.nome}`}
            className="flex h-6 cursor-pointer items-center px-1"
          >
            <span
              className={
                i === indice
                  ? "h-2 w-6 rounded-full bg-zinc-900 transition-all"
                  : "size-2 rounded-full bg-zinc-300 transition-all hover:bg-zinc-400"
              }
            />
          </button>
        ))}
      </div>
    </div>
  );
}
