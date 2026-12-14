// esqueleto do card, aparece enquanto os usuários carregam
export default function CardCarregando() {
  return (
    <div className="animate-pulse rounded-3xl bg-white p-6 ring-1 ring-zinc-200">
      <div className="flex items-start justify-between">
        <div className="size-12 rounded-full bg-zinc-200" />
        <div className="h-6 w-20 rounded-full bg-zinc-200" />
      </div>
      <div className="mt-4 h-5 w-2/3 rounded bg-zinc-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-zinc-200" />
      <div className="mt-4 h-4 w-3/4 rounded bg-zinc-200" />
      <div className="mt-6 h-4 w-24 rounded bg-zinc-200" />
    </div>
  );
}
