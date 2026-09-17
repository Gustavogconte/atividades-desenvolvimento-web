import { useState } from 'react'
import TopoPagina from '../components/TopoPagina'
import ListaProdutos from '../components/ListaProdutos'
import { produtos } from '../dados/produtos'

const categorias = ['Todos', 'Bovino', 'Espetinhos', 'Linguiça']

function Produtos() {
  const [categoria, setCategoria] = useState('Todos')

  const produtosFiltrados =
    categoria === 'Todos'
      ? produtos
      : produtos.filter((produto) => produto.categoria === categoria)

  return (
    <>
      <TopoPagina
        titulo="Nossos produtos"
        texto="Todos os cortes pesados na hora e embalados a vácuo."
      />

      <section className="secao secao-clara">
        <div className="container">
          <h2 className="titulo centro">Categorias</h2>
          <p className="subtitulo centro">Escolha por espécie ou tipo de preparo.</p>

          <div className="filtros">
            {categorias.map((item) => (
              <button
                key={item}
                className={item === categoria ? 'filtro ativo' : 'filtro'}
                onClick={() => setCategoria(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <h2 className="titulo">Catálogo completo</h2>
          <p className="subtitulo">
            Mostrando {produtosFiltrados.length} de {produtos.length} produtos.
          </p>
          <ListaProdutos produtos={produtosFiltrados} />
        </div>
      </section>
    </>
  )
}

export default Produtos
