"use client";

import { useEffect, useState } from "react";
import CardUsuario from "@/components/CardUsuario";
import CardCarregando from "@/components/CardCarregando";
import { areas, usuariosMock, type Usuario } from "@/dados/usuarios";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState("");
  const [areaEscolhida, setAreaEscolhida] = useState("Todas");

  // carrega os usuários quando a página abre.
  // o setTimeout faz o papel do tempo de resposta de uma API
  useEffect(() => {
    const timer = setTimeout(() => {
      setUsuarios(usuariosMock);
      setCarregando(false);
    }, 800);

    // cleanup: roda quando sai da página. se sair antes de carregar, cancela o timer
    return () => {
      clearTimeout(timer);
      console.log("saiu da lista de usuários");
    };
  }, []);

  // lista que aparece na tela, já com a busca e o filtro
  const filtrados = usuarios.filter((usuario) => {
    const texto = busca.trim().toLowerCase();
    const bateBusca =
      usuario.nome.toLowerCase().includes(texto) ||
      usuario.email.toLowerCase().includes(texto) ||
      usuario.cargo.toLowerCase().includes(texto);
    const bateArea = areaEscolhida === "Todas" || usuario.area === areaEscolhida;

    return bateBusca && bateArea;
  });

  function limparFiltros() {
    setBusca("");
    setAreaEscolhida("Todas");
  }

  return (
    <div className="py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Usuários</h1>
          <p className="mt-1 text-zinc-500">
            {carregando ? "Carregando a lista..." : `${filtrados.length} de ${usuarios.length} usuários`}
          </p>
        </div>

        <div className="w-full sm:w-80">
          <label htmlFor="busca" className="sr-only">
            Buscar usuário
          </label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome, e-mail ou cargo"
            disabled={carregando}
            className="w-full rounded-full border border-zinc-300 bg-white px-5 py-2.5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 disabled:opacity-50"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {["Todas", ...areas].map((area) => (
          <button
            key={area}
            type="button"
            onClick={() => setAreaEscolhida(area)}
            disabled={carregando}
            className={
              area === areaEscolhida
                ? "cursor-pointer rounded-full bg-zinc-900 px-4 py-1.5 text-sm font-medium text-white disabled:opacity-50"
                : "cursor-pointer rounded-full bg-white px-4 py-1.5 text-sm font-medium text-zinc-600 ring-1 ring-zinc-200 transition hover:bg-zinc-100 disabled:opacity-50"
            }
          >
            {area}
          </button>
        ))}
      </div>

      {carregando && (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <li key={n}>
              <CardCarregando />
            </li>
          ))}
        </ul>
      )}

      {!carregando && filtrados.length === 0 && (
        <div className="mt-8 rounded-3xl border-2 border-dashed border-zinc-200 py-16 text-center">
          <p className="text-lg font-semibold text-zinc-900">Nenhum usuário encontrado</p>
          <p className="mt-1 text-zinc-500">Tente buscar por outro nome ou escolha outra área.</p>
          <button
            type="button"
            onClick={limparFiltros}
            className="mt-6 cursor-pointer rounded-full bg-zinc-900 px-5 py-2.5 font-semibold text-white transition hover:bg-zinc-700"
          >
            Limpar filtros
          </button>
        </div>
      )}

      {!carregando && filtrados.length > 0 && (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((usuario) => (
            <li key={usuario.id}>
              <CardUsuario usuario={usuario} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
