// elementos da tela
const inputNome = document.querySelector('#nome')
const mensagemNome = document.querySelector('#mensagem-nome')
const contador = document.querySelector('#contador')
const barras = document.querySelectorAll('.barra')

const inputEmail = document.querySelector('#email')
const mensagemEmail = document.querySelector('#mensagem-email')

const cracha = document.querySelector('#cracha')
const crachaIniciais = document.querySelector('#cracha-iniciais')
const crachaNome = document.querySelector('#cracha-nome')
const crachaEmail = document.querySelector('#cracha-email')
const crachaStatus = document.querySelector('#cracha-status')

const botaoTema = document.querySelector('#botao-tema')

// formato simples de e-mail: alguma-coisa@alguma-coisa.algo
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// classes de cada estado. o neutro tem a versão dark: também,
// por isso tiramos todas antes de colocar a do estado novo
const coresBorda = {
  neutro: ['border-slate-300', 'dark:border-slate-700'],
  erro: ['border-red-500'],
  sucesso: ['border-emerald-500'],
}

const coresTexto = {
  neutro: ['text-slate-500', 'dark:text-slate-400'],
  erro: ['text-red-600', 'dark:text-red-400'],
  sucesso: ['text-emerald-600', 'dark:text-emerald-400'],
}

const coresBarra = {
  neutro: ['bg-slate-200', 'dark:bg-slate-800'],
  erro: ['bg-red-500'],
  sucesso: ['bg-emerald-500'],
}

const coresStatus = {
  neutro: ['bg-amber-100', 'text-amber-700', 'dark:bg-amber-500/15', 'dark:text-amber-300'],
  sucesso: ['bg-emerald-100', 'text-emerald-700', 'dark:bg-emerald-500/15', 'dark:text-emerald-300'],
}

function pintar(elemento, cores, estado) {
  for (const chave in cores) {
    elemento.classList.remove(...cores[chave])
  }
  elemento.classList.add(...cores[estado])
}

// "Ana Souza" -> "AS", "Ana" -> "A"
function pegarIniciais(nome) {
  const partes = nome.split(' ').filter((parte) => parte !== '')

  if (partes.length === 0) return '?'
  if (partes.length === 1) return partes[0][0].toUpperCase()

  const primeira = partes[0][0]
  const ultima = partes[partes.length - 1][0]
  return (primeira + ultima).toUpperCase()
}

function validarNome() {
  // trim para não contar espaço como letra
  const nome = inputNome.value.trim()

  if (nome.length === 1) {
    contador.textContent = '1 caractere'
  } else {
    contador.textContent = nome.length + ' caracteres'
  }

  // cada caractere acende uma barrinha, e quando chega em 3 ficam todas verdes
  barras.forEach((barra, i) => {
    if (nome.length >= 3) {
      pintar(barra, coresBarra, 'sucesso')
    } else if (i < nome.length) {
      pintar(barra, coresBarra, 'erro')
    } else {
      pintar(barra, coresBarra, 'neutro')
    }
  })

  if (nome.length < 3) {
    mensagemNome.textContent = 'Curto demais! O nome precisa ter pelo menos 3 caracteres.'
    pintar(inputNome, coresBorda, 'erro')
    pintar(mensagemNome, coresTexto, 'erro')
  } else {
    mensagemNome.textContent = 'Nome válido!'
    pintar(inputNome, coresBorda, 'sucesso')
    pintar(mensagemNome, coresTexto, 'sucesso')
  }

  atualizarCracha()
}

function validarEmail() {
  const email = inputEmail.value.trim()

  if (formatoEmail.test(email)) {
    mensagemEmail.textContent = 'E-mail válido!'
    pintar(inputEmail, coresBorda, 'sucesso')
    pintar(mensagemEmail, coresTexto, 'sucesso')
  } else {
    mensagemEmail.textContent = 'Digite um e-mail válido, por exemplo ana@email.com'
    pintar(inputEmail, coresBorda, 'erro')
    pintar(mensagemEmail, coresTexto, 'erro')
  }

  atualizarCracha()
}

// o crachá mostra o que está sendo digitado e só fica "pronto" com os dois campos certos
function atualizarCracha() {
  const nome = inputNome.value.trim()
  const email = inputEmail.value.trim()

  crachaIniciais.textContent = pegarIniciais(nome)
  crachaNome.textContent = nome === '' ? 'Seu nome aqui' : nome
  crachaEmail.textContent = email === '' ? 'voce@email.com' : email

  const pronto = nome.length >= 3 && formatoEmail.test(email)

  if (pronto) {
    crachaStatus.textContent = 'Crachá pronto'
    pintar(crachaStatus, coresStatus, 'sucesso')
  } else {
    crachaStatus.textContent = 'Aguardando dados'
    pintar(crachaStatus, coresStatus, 'neutro')
  }

  // o crachá fica torto até estar pronto, aí ele "endireita"
  cracha.classList.toggle('-rotate-3', !pronto)
  cracha.classList.toggle('scale-105', pronto)
}

// evento 'input' dispara a cada tecla, por isso a validação é em tempo real
inputNome.addEventListener('input', validarNome)
inputEmail.addEventListener('input', validarEmail)

// tema claro/escuro, salvo no localStorage pra continuar igual quando recarregar a página
botaoTema.addEventListener('click', () => {
  const escuro = document.documentElement.classList.toggle('dark')
  localStorage.setItem('tema', escuro ? 'escuro' : 'claro')
})
