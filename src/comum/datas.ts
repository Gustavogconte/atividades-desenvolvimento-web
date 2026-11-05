// as datas sao salvas como 'YYYY-MM-DD' (coluna date)

export function hoje() {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
}

export function somarDias(data: string, dias: number) {
  const d = new Date(data + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + dias)
  return d.toISOString().slice(0, 10)
}

export function diferencaEmDias(inicio: string, fim: string) {
  const a = new Date(inicio + 'T00:00:00Z').getTime()
  const b = new Date(fim + 'T00:00:00Z').getTime()
  return Math.round((b - a) / (1000 * 60 * 60 * 24))
}
