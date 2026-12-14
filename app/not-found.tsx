import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="py-24 text-center">
      <p className="text-8xl font-bold text-zinc-200">404</p>
      <h1 className="mt-4 text-2xl font-bold text-zinc-900">Página não encontrada</h1>
      <p className="mt-2 text-zinc-500">O endereço digitado não existe.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
      >
        Voltar para o início
      </Link>
    </div>
  );
}
