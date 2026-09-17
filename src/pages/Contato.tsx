import type { FormEvent } from 'react'
import TopoPagina from '../components/TopoPagina'

const informacoes = [
  { titulo: 'Endereço', texto: 'Linha Gaúcha, Buricá — Santa Helena, PR' },
  { titulo: 'Telefone', texto: '(45) 3268-8719 — atende também no WhatsApp.' },
  { titulo: 'Instagram', texto: '@er.carnes' },
  { titulo: 'Área de entrega', texto: 'Todo o município de Santa Helena, com frota refrigerada própria.' },
]

const horarios = [
  { dia: 'Segunda a sexta', hora: '8h às 17h30' },
  { dia: 'Sábado', hora: '8h às 17h30' },
  { dia: 'Domingo', hora: 'Fechado' },
]

function Contato() {
  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    alert('Mensagem enviada! Retornaremos no mesmo dia útil.')
    evento.currentTarget.reset()
  }

  return (
    <>
      <TopoPagina
        titulo="Fale com a gente"
        texto="Dúvida sobre corte, prazo ou entrega? Responde rápido."
      />

      <section className="secao">
        <div className="container area-contato">
          <div className="formulario">
            <h2 className="titulo">Envie uma mensagem</h2>
            <p className="subtitulo">Preencha os campos abaixo e retornamos no mesmo dia útil.</p>

            <form className="campos" onSubmit={enviar}>
              <div className="dupla">
                <div className="campo">
                  <label htmlFor="nome">Nome</label>
                  <input type="text" id="nome" placeholder="Seu nome" required />
                </div>
                <div className="campo">
                  <label htmlFor="telefone">Telefone</label>
                  <input type="tel" id="telefone" placeholder="(45) 99999-9999" required />
                </div>
              </div>

              <div className="campo">
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" placeholder="voce@email.com" required />
              </div>

              <div className="campo">
                <label htmlFor="assunto">Assunto</label>
                <input type="text" id="assunto" placeholder="Sobre o que você quer falar?" />
              </div>

              <div className="campo">
                <label htmlFor="mensagem">Mensagem</label>
                <textarea id="mensagem" placeholder="Escreva sua mensagem aqui..." required></textarea>
              </div>

              <button type="submit" className="botao">Enviar mensagem</button>
            </form>
          </div>

          <aside className="info-contato">
            {informacoes.map((item) => (
              <div className="bloco" key={item.titulo}>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <section className="secao secao-clara">
        <div className="container">
          <h2 className="titulo centro">Horário de atendimento</h2>
          <p className="subtitulo centro">
            Pedidos feitos até as 10h saem para entrega no mesmo dia.
          </p>

          <div className="horarios">
            {horarios.map((item) => (
              <div className="linha" key={item.dia}>
                <span>{item.dia}</span>
                <span className={item.hora === 'Fechado' ? 'fechado' : ''}>{item.hora}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Contato
