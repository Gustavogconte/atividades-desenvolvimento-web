import Link from "next/link";
import Avatar from "./Avatar";
import EtiquetaArea from "./EtiquetaArea";
import type { Usuario } from "@/dados/usuarios";

export default function CardUsuario({ usuario }: { usuario: Usuario }) {
  return (
    <Link
      href={`/usuarios/${usuario.id}`}
      className="group flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-zinc-200 transition hover:-translate-y-1 hover:shadow-lg hover:ring-zinc-300"
    >
      <div className="flex items-start justify-between">
        <Avatar nome={usuario.nome} area={usuario.area} />
        <EtiquetaArea area={usuario.area} />
      </div>

      <h2 className="mt-4 text-lg font-bold text-zinc-900">{usuario.nome}</h2>
      <p className="text-zinc-600">{usuario.cargo}</p>
      <p className="mt-3 text-sm text-zinc-500">{usuario.email}</p>

      <p className="mt-auto pt-5 text-sm font-semibold text-emerald-600">
        Ver perfil <span className="inline-block transition group-hover:translate-x-1">→</span>
      </p>
    </Link>
  );
}
