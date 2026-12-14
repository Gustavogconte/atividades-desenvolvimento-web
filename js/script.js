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
const statusAguardando = document.querySelector('#status-aguardando')
const statusPronto = document.querySelector('#status-pronto')

const botaoTema = document.querySelector('#botao-tema')

// formato simples de e-mail: texto@texto.texto
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// deixa o campo vermelho ou verde. tira antes a cor cinza do começo,
// senão ela fica brigando com a cor nova
function marcarCampo(input, mensagem, valido) {
  input.classList.remove('border-slate-300', 'dark:border-slate-700')
  mensagem.classList.remove('text-slate-500', 'dark:text-slate-400')

  input.classList.toggle('border-red-500', !valido)
  input.classList.toggle('border-emerald-500', valido)
  mensagem.classList.toggle('text-red-600', !valido)
  mensagem.classList.toggle('dark:text-red-400', !valido)
  mensagem.classList.toggle('text-emerald-600', valido)
  mensagem.classList.toggle('dark:text-emerald-400', valido)
}

// "Ana Souza" -> "AS"
function pegarIniciais(nome) {
  if (nome === '') return '?'

  const partes = nome.split(' ')
  if (partes.length === 1) return nome[0].toUpperCase()

  const primeira = partes[0][0]
  const ultima = partes[partes.length - 1][0]
  return (primeira + ultima).toUpperCase()
}

function validarNome() {
  // trim tira os espaços do começo e do fim
  const nome = inputNome.value.trim()

  contador.textContent = nome.length + ' caracteres'

  // cada caractere acende uma barrinha
  barras.forEach((barra, i) => {
    const acesa = i < nome.length
    barra.classList.toggle('bg-slate-200', !acesa)
    barra.classList.toggle('dark:bg-slate-800', !acesa)
    barra.classList.toggle('bg-red-500', acesa && nome.length < 3)
    barra.classList.toggle('bg-emerald-500', acesa && nome.length >= 3)
  })

  if (nome.length < 3) {
    mensagemNome.textContent = 'Curto demais! O nome precisa ter pelo menos 3 caracteres.'
    marcarCampo(inputNome, mensagemNome, false)
  } else {
    mensagemNome.textContent = 'Nome válido!'
    marcarCampo(inputNome, mensagemNome, true)
  }

  atualizarCracha()
}

function validarEmail() {
  const email = inputEmail.value.trim()

  if (formatoEmail.test(email)) {
    mensagemEmail.textContent = 'E-mail válido!'
    marcarCampo(inputEmail, mensagemEmail, true)
  } else {
    mensagemEmail.textContent = 'Digite um e-mail válido, por exemplo ana@email.com'
    marcarCampo(inputEmail, mensagemEmail, false)
  }

  atualizarCracha()
}

// o crachá mostra o que está sendo digitado e só fica pronto com os dois campos certos
function atualizarCracha() {
  const nome = inputNome.value.trim()
  const email = inputEmail.value.trim()

  crachaIniciais.textContent = pegarIniciais(nome)
  crachaNome.textContent = nome === '' ? 'Seu nome aqui' : nome
  crachaEmail.textContent = email === '' ? 'voce@email.com' : email

  const pronto = nome.length >= 3 && formatoEmail.test(email)

  statusAguardando.classList.toggle('hidden', pronto)
  statusPronto.classList.toggle('hidden', !pronto)

  // o crachá fica torto até ficar pronto, aí ele endireita
  cracha.classList.toggle('-rotate-3', !pronto)
}

// o evento 'input' dispara a cada letra digitada, por isso a validação é em tempo real
inputNome.addEventListener('input', validarNome)
inputEmail.addEventListener('input', validarEmail)

// se o navegador lembrar o que estava digitado ao voltar pra página, já valida
if (inputNome.value !== '') validarNome()
if (inputEmail.value !== '') validarEmail()

// tema claro ou escuro, salvo no localStorage pra continuar igual quando recarregar
botaoTema.addEventListener('click', () => {
  const escuro = document.documentElement.classList.toggle('dark')
  localStorage.setItem('tema', escuro ? 'escuro' : 'claro')
})
