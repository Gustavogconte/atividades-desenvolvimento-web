import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <Link to="/" className="logo">
          <img src="/imagens/logo.png" alt="ER Carnes" />
        </Link>
        <nav>
          <ul className="menu">
            <li><NavLink to="/" end>Início</NavLink></li>
            <li><NavLink to="/produtos">Produtos</NavLink></li>
            <li><NavLink to="/contato">Contato</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
