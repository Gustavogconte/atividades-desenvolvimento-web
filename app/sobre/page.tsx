import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre - Conecta",
};

const rotas = [
  { caminho: "/", texto: "Início, com um usuário em destaque que troca sozinho a cada 4 segundos." },
  { caminho: "/usuarios", texto: "Lista de usuários, com busca por nome, e-mail ou cargo e filtro por área." },
  { caminho: "/usuarios/[id]", texto: "Perfil do usuário, buscado no array pelo id que vem na URL." },
  { caminho: "/sobre", texto: "Esta página." },
];

const tecnologias = ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"];

export default function Sobre() {
  return (
    <div className="max-w-3xl py-10">
      <h1 className="text-3xl font-bold text-zinc-900">Sobre o projeto</h1>
      <p className="mt-4 text-lg text-zinc-600">
        Um pequeno sistema de usuários feito em Next.js com o App Router, para praticar rotas, useState e
        useEffect. Os usuários ficam num array dentro do código, no lugar de uma API, e as páginas simulam o
        tempo de carregamento com um setTimeout.
      </p>

      <h2 className="mt-10 text-xl font-bold text-zinc-900">Rotas</h2>
      <ul className="mt-4 divide-y divide-zinc-200 rounded-3xl bg-white ring-1 ring-zinc-200">
        {rotas.map((rota) => (
          <li key={rota.caminho} className="flex flex-col gap-1 p-5 sm:flex-row sm:gap-6">
            <code className="w-36 shrink-0 font-semibold text-emerald-700">{rota.caminho}</code>
            <span className="text-zinc-600">{rota.texto}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-bold text-zinc-900">Vendo o useEffect funcionar</h2>
      <p className="mt-4 text-zinc-600">
        Abra o console do navegador (F12) e entre no perfil de um usuário. Quando você troca para o próximo ou
        volta para a lista, o cleanup do useEffect mostra no console de qual usuário você saiu.
      </p>

      <h2 className="mt-10 text-xl font-bold text-zinc-900">Feito com</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tecnologias.map((tecnologia) => (
          <li key={tecnologia} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-zinc-700 ring-1 ring-zinc-200">
            {tecnologia}
          </li>
        ))}
      </ul>
    </div>
  );
}
