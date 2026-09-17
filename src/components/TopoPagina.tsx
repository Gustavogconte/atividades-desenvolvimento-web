type TopoPaginaProps = {
  titulo: string
  texto: string
}

function TopoPagina({ titulo, texto }: TopoPaginaProps) {
  return (
    <section className="topo-pagina">
      <div className="container">
        <h1>{titulo}</h1>
        <p>{texto}</p>
      </div>
    </section>
  )
}

export default TopoPagina
