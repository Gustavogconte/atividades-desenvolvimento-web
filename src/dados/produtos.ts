export type Produto = {
  id: number
  nome: string
  preco: number
  unidade: string
  categoria: string
  imagem: string
}

export const produtos: Produto[] = [
  {
    id: 1,
    nome: 'Bisteca Fiorentina',
    preco: 89.9,
    unidade: 'kg',
    categoria: 'Bovino',
    imagem: '/imagens/bisteca-fiorentina.jpg',
  },
  {
    id: 2,
    nome: 'Cowboy Steak',
    preco: 94.9,
    unidade: 'kg',
    categoria: 'Bovino',
    imagem: '/imagens/cowboy-steak-bovino.jpg',
  },
  {
    id: 3,
    nome: 'Fraldinha Premium',
    preco: 62.9,
    unidade: 'kg',
    categoria: 'Bovino',
    imagem: '/imagens/fraldinha-bovina-premium.jpg',
  },
  {
    id: 4,
    nome: 'Cupim Mexicano',
    preco: 54.9,
    unidade: 'kg',
    categoria: 'Bovino',
    imagem: '/imagens/cupim-mexicano-temperado.jpg',
  },
  {
    id: 5,
    nome: 'Espetinho Bovino',
    preco: 6.5,
    unidade: 'un.',
    categoria: 'Espetinhos',
    imagem: '/imagens/espetinho-bovino-temperado.jpg',
  },
  {
    id: 6,
    nome: 'Linguiça de Costela',
    preco: 48.9,
    unidade: 'kg',
    categoria: 'Linguiça',
    imagem: '/imagens/linguica-costela-queijo-goiabada.jpg',
  },
]
