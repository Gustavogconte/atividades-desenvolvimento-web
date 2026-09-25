import { useState, useEffect } from 'react'
import CampoNumero from './CampoNumero.jsx'

function Contador({ titulo }) {
  const [contador, setContador] = useState(0)
  const [step, setStep] = useState(1)
  const [min, setMin] = useState(0)
  const [max, setMax] = useState(10)

  // validacao dos inputs
  let erro = ''
  if (step <= 0) {
    erro = 'O step deve ser maior que 0'
  } else if (min > max) {
    erro = 'O mínimo não pode ser maior que o máximo'
  }

  // quando o min ou o max mudam, ajusta o contador se ele ficou fora do intervalo
  useEffect(() => {
    if (min > max) return

    if (contador < min) setContador(min)
    if (contador > max) setContador(max)
  }, [min, max])

  function incrementar() {
    setContador(Math.min(contador + step, max))
  }

  function decrementar() {
    setContador(Math.max(contador - step, min))
  }

  function resetar() {
    let valor = 0
    if (min > 0) valor = min
    if (max < 0) valor = max
    setContador(valor)
  }

  return (
    <div className="contador">
      <h2>{titulo}</h2>

      <p className="valor">{contador}</p>

      <div className="botoes">
        <button onClick={decrementar} disabled={erro !== ''}>-</button>
        <button onClick={resetar}>Resetar</button>
        <button onClick={incrementar} disabled={erro !== ''}>+</button>
      </div>

      <div className="campos">
        <CampoNumero label="Step" valor={step} onChange={setStep} />
        <CampoNumero label="Mínimo" valor={min} onChange={setMin} />
        <CampoNumero label="Máximo" valor={max} onChange={setMax} />
      </div>

      {erro && <p className="erro">{erro}</p>}
    </div>
  )
}

export default Contador
