type CardProdutoProps = {
  nome: string
  preco: number
  unidade: string
  imagem: string
}

function CardProduto({ nome, preco, unidade, imagem }: CardProdutoProps) {
  return (
    <article className="card produto">
      <img src={imagem} alt={nome} />
      <div className="produto-info">
        <h3>{nome}</h3>
        <div className="produto-rodape">
          <span className="preco">
            R$ {preco.toFixed(2).replace('.', ',')} <span>/{unidade}</span>
          </span>
          <button className="botao">Comprar</button>
        </div>
      </div>
    </article>
  )
}

export default CardProduto
