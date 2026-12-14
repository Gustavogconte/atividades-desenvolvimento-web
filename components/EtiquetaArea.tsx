import { coresArea } from "@/dados/usuarios";

export default function EtiquetaArea({ area }: { area: string }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${coresArea[area].etiqueta}`}>
      {area}
    </span>
  );
}
