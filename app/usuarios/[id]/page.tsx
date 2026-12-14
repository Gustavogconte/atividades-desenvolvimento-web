"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Avatar from "@/components/Avatar";
import EtiquetaArea from "@/components/EtiquetaArea";
import { coresArea, usuariosMock, type Usuario } from "@/dados/usuarios";

export default function DetalheUsuario() {
  // pega o id da URL, ex: /usuarios/3 -> params.id = "3"
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  // esse useEffect reage à mudança do id: toda vez que o id da URL muda ele roda de novo
  useEffect(() => {
    setCarregando(true);
    console.log("abriu o usuário " + id);

    const timer = setTimeout(() => {
      const encontrado = usuariosMock.find((u) => u.id === id);
      setUsuario(encontrado ?? null);
      setCarregando(false);
    }, 400);

    // cleanup: roda quando sai da página ou antes de trocar para outro usuário
    return () => {
      clearTimeout(timer);
      console.log("saiu do usuário " + id);
    };
  }, [id]);

  if (carregando) {
    return (
      <div className="animate-pulse py-10">
        <div className="h-4 w-32 rounded bg-zinc-200" />
        <div className="mt-6 overflow-hidden rounded-3xl bg-white ring-1 ring-zinc-200">
          <div className="h-32 bg-zinc-200" />
          <div className="px-6 pb-8 md:px-10">
            <div className="-mt-14 size-28 rounded-full bg-zinc-300 ring-4 ring-white" />
            <div className="mt-4 h-8 w-64 rounded bg-zinc-200" />
            <div className="mt-2 h-5 w-48 rounded bg-zinc-200" />
            <div className="mt-6 h-4 w-full max-w-xl rounded bg-zinc-200" />
          </div>
        </div>
      </div>
    );
  }

  // id que não existe no array, ou que nem é número (/usuarios/abc)
  if (!usuario) {
    return (
      <div className="py-24 text-center">
        <p className="text-8xl font-bold text-zinc-200">?</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">Usuário não encontrado</h1>
        <p className="mt-2 text-zinc-500">Não existe nenhum usuário com o id &quot;{params.id}&quot;.</p>
        <Link
          href="/usuarios"
          className="mt-8 inline-block rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
        >
          Voltar para a lista
        </Link>
      </div>
    );
  }

  // vizinhos no array, para os botões de anterior e próximo
  const posicao = usuariosMock.findIndex((u) => u.id === usuario.id);
  const anterior = usuariosMock[posicao - 1];
  const proximo = usuariosMock[posicao + 1];

  return (
    <div className="py-10">
      <Link href="/usuarios" className="text-sm font-medium text-zinc-500 transition hover:text-zinc-900">
        ← Voltar para a lista
      </Link>

      <article className="mt-6 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-zinc-200">
        <div className={`h-32 bg-linear-to-r ${coresArea[usuario.area].avatar}`} />

        <div className="px-6 pb-8 md:px-10">
          <div className="-mt-14 flex items-end justify-between gap-4">
            <Avatar nome={usuario.nome} area={usuario.area} grande />
            <EtiquetaArea area={usuario.area} />
          </div>

          <h1 className="mt-4 text-3xl font-bold text-zinc-900">{usuario.nome}</h1>
          <p className="text-lg text-zinc-600">{usuario.cargo}</p>
          <p className="mt-6 max-w-2xl text-zinc-700">{usuario.bio}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-zinc-50 p-4">
              <dt className="text-sm text-zinc-500">E-mail</dt>
              <dd className="mt-1 font-medium text-zinc-900">
                <a href={`mailto:${usuario.email}`} className="hover:underline">
                  {usuario.email}
                </a>
              </dd>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4">
              <dt className="text-sm text-zinc-500">Cidade</dt>
              <dd className="mt-1 font-medium text-zinc-900">{usuario.cidade}</dd>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4">
              <dt className="text-sm text-zinc-500">No time desde</dt>
              <dd className="mt-1 font-medium text-zinc-900">{usuario.desde}</dd>
            </div>
          </dl>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-zinc-500">Habilidades</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {usuario.habilidades.map((habilidade) => (
              <li key={habilidade} className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700">
                {habilidade}
              </li>
            ))}
          </ul>
        </div>
      </article>

      {/* trocar de usuário por aqui muda só o id da URL, e o useEffect de cima roda de novo */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {anterior ? (
          <Link
            href={`/usuarios/${anterior.id}`}
            className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 transition hover:ring-zinc-400"
          >
            <p className="text-sm text-zinc-500">← Anterior</p>
            <p className="font-semibold text-zinc-900">{anterior.nome}</p>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {proximo && (
          <Link
            href={`/usuarios/${proximo.id}`}
            className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 transition hover:ring-zinc-400 sm:text-right"
          >
            <p className="text-sm text-zinc-500">Próximo →</p>
            <p className="font-semibold text-zinc-900">{proximo.nome}</p>
          </Link>
        )}
      </div>
    </div>
  );
}
