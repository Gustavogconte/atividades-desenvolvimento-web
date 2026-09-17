import CardProduto from './CardProduto'
import type { Produto } from '../dados/produtos'

type ListaProdutosProps = {
  produtos: Produto[]
}

function ListaProdutos({ produtos }: ListaProdutosProps) {
  return (
    <div className="grade">
      {produtos.map((produto) => (
        <CardProduto
          key={produto.id}
          nome={produto.nome}
          preco={produto.preco}
          unidade={produto.unidade}
          imagem={produto.imagem}
        />
      ))}
    </div>
  )
}

export default ListaProdutos
