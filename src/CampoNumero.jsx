// componente de input numerico, recebe tudo por props
function CampoNumero({ label, valor, onChange }) {
  return (
    <div className="campo">
      <label>{label}</label>
      <input
        type="number"
        value={valor}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export default CampoNumero
