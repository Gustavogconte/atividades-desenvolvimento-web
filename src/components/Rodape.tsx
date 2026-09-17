import { Link } from 'react-router-dom'

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <div className="rodape-colunas">
          <div className="rodape-coluna">
            <img src="/imagens/logo-rodape.png" alt="ER Carnes" />
            <p>Carne fresca com procedência, direto do abatedouro para a sua mesa.</p>
          </div>
          <div className="rodape-coluna">
            <h4>NAVEGAÇÃO</h4>
            <ul>
              <li><Link to="/">Início</Link></li>
              <li><Link to="/produtos">Produtos</Link></li>
              <li><Link to="/contato">Contato</Link></li>
            </ul>
          </div>
          <div className="rodape-coluna">
            <h4>CONTATO</h4>
            <ul>
              <li>(45) 3268-8719</li>
              <li>Instagram @er.carnes</li>
              <li>Linha Gaúcha, Buricá — Santa Helena, PR</li>
            </ul>
          </div>
        </div>
        <div className="rodape-fim">
          <p>CNPJ 18.046.496/0001-08 · Registro sanitário SIM · 37-EC</p>
          <p>© 2026 ER Carnes. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Rodape
