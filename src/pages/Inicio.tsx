import { Link } from 'react-router-dom'
import ListaProdutos from '../components/ListaProdutos'
import { produtos } from '../dados/produtos'

const diferenciais = [
  { titulo: 'Corte na hora', texto: 'Você diz como quer, a gente corta na hora.' },
  { titulo: 'Entrega própria', texto: 'Carro nosso, refrigerado. Chega gelada.' },
  { titulo: 'Inspeção oficial', texto: 'Selo SIM 37-EC em toda peça.' },
]

function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="container hero-conteudo">
          <h1>Carne fresca, direto do abatedouro pra sua brasa</h1>
          <p>
            Bovino, suíno, ovino, aves e embutidos. Separado e pesado na hora, com entrega no
            dia que você marcar.
          </p>
          <div className="hero-botoes">
            <Link to="/produtos" className="botao">Ver produtos</Link>
            <Link to="/contato" className="botao botao-branco">Fale conosco</Link>
          </div>
        </div>
      </section>

      <section className="secao secao-clara">
        <div className="container">
          <h2 className="titulo">Por que comprar aqui</h2>
          <p className="subtitulo">Três coisas que fazem diferença no churrasco.</p>

          <div className="lista">
            {diferenciais.map((item) => (
              <div className="card diferencial" key={item.titulo}>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <h2 className="titulo">Destaques da semana</h2>
          <p className="subtitulo">Os cortes que mais saem aqui na loja.</p>
          <ListaProdutos produtos={produtos.slice(0, 3)} />
        </div>
      </section>
    </>
  )
}

export default Inicio
