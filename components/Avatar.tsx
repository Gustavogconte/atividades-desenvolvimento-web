import { coresArea } from "@/dados/usuarios";

type Props = {
  nome: string;
  area: string;
  grande?: boolean;
};

// "Ana Souza" -> "AS"
function pegarIniciais(nome: string) {
  const partes = nome.split(" ");
  if (partes.length === 1) return partes[0][0].toUpperCase();

  const primeira = partes[0][0];
  const ultima = partes[partes.length - 1][0];
  return (primeira + ultima).toUpperCase();
}

export default function Avatar({ nome, area, grande = false }: Props) {
  const tamanho = grande ? "size-28 text-4xl ring-4 ring-white" : "size-12 text-base";

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-linear-to-br font-bold text-white shadow-md ${coresArea[area].avatar} ${tamanho}`}
    >
      {pegarIniciais(nome)}
    </div>
  );
}
