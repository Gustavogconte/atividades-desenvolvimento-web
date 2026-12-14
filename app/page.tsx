import Link from "next/link";
import Destaque from "@/components/Destaque";
import { usuariosMock } from "@/dados/usuarios";

export default function Home() {
  // os números saem dos próprios dados, nada escrito à mão
  const totalAreas = new Set(usuariosMock.map((u) => u.area)).size;
  const totalCidades = new Set(usuariosMock.map((u) => u.cidade)).size;

  const numeros = [
    { valor: usuariosMock.length, texto: "usuários cadastrados" },
    { valor: totalAreas, texto: "áreas no time" },
    { valor: totalCidades, texto: "cidades do Paraná" },
  ];

  return (
    <>
      <section className="grid items-center gap-14 py-12 md:grid-cols-2 md:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 ring-1 ring-emerald-200">
            <span className="size-2 rounded-full bg-emerald-500" />
            Feito com Next.js
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            Todo o time em <span className="text-emerald-600">um só lugar</span>.
          </h1>
          <p className="mt-4 text-lg text-zinc-600">
            Veja quem faz parte do time, procure por nome ou por área e abra o perfil de cada pessoa.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/usuarios"
              className="rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
            >
              Ver usuários
            </Link>
            <Link
              href="/sobre"
              className="rounded-full px-6 py-3 font-semibold text-zinc-700 ring-1 ring-zinc-300 transition hover:bg-white"
            >
              Sobre o projeto
            </Link>
          </div>
        </div>

        <Destaque />
      </section>

      <section className="grid gap-4 pb-16 sm:grid-cols-3">
        {numeros.map((numero) => (
          <div key={numero.texto} className="rounded-3xl bg-white p-6 ring-1 ring-zinc-200">
            <p className="text-4xl font-bold text-zinc-900">{numero.valor}</p>
            <p className="mt-1 text-zinc-500">{numero.texto}</p>
          </div>
        ))}
      </section>
    </>
  );
}
