import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { AutoresService } from '../autores/autores.service'
import { CategoriasService } from '../categorias/categorias.service'
import { AtualizarLivroDto } from './dto/atualizar-livro.dto'
import { CriarLivroDto } from './dto/criar-livro.dto'
import { FiltroLivrosDto } from './dto/filtro-livros.dto'
import { LivrosRepository } from './livros.repository'

@Injectable()
export class LivrosService {
  constructor(
    private livrosRepository: LivrosRepository,
    private autoresService: AutoresService,
    private categoriasService: CategoriasService,
  ) {}

  async listar(filtro: FiltroLivrosDto) {
    return await this.livrosRepository.listar(filtro)
  }

  async buscarPorId(id: number) {
    const livro = await this.livrosRepository.buscarPorId(id)
    if (!livro) {
      throw new NotFoundException(`Livro ${id} não encontrado`)
    }
    return livro
  }

  async criar(dados: CriarLivroDto) {
    // da 404 se o autor ou a categoria nao existir
    const autor = await this.autoresService.buscarPorId(dados.autorId)
    const categoria = await this.categoriasService.buscarPorId(dados.categoriaId)

    return await this.livrosRepository.salvar({
      titulo: dados.titulo,
      anoPublicacao: dados.anoPublicacao ?? null,
      exemplares: dados.exemplares,
      autor,
      categoria,
    })
  }

  async atualizar(id: number, dados: AtualizarLivroDto) {
    const livro = await this.buscarPorId(id)

    if (dados.titulo !== undefined) livro.titulo = dados.titulo
    if (dados.anoPublicacao !== undefined) livro.anoPublicacao = dados.anoPublicacao
    if (dados.exemplares !== undefined) livro.exemplares = dados.exemplares

    if (dados.autorId !== undefined) {
      livro.autor = await this.autoresService.buscarPorId(dados.autorId)
    }
    if (dados.categoriaId !== undefined) {
      livro.categoria = await this.categoriasService.buscarPorId(dados.categoriaId)
    }

    return await this.livrosRepository.salvar(livro)
  }

  async remover(id: number) {
    const livro = await this.buscarPorId(id)

    // R6 - nao pode excluir livro que esta emprestado
    const abertos = await this.livrosRepository.contarEmprestimosAbertos(id)
    if (abertos > 0) {
      throw new ConflictException(`Livro ${id} tem empréstimo em aberto e não pode ser excluído`)
    }

    await this.livrosRepository.remover(livro)
  }
}
