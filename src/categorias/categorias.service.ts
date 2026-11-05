import { Injectable, NotFoundException } from '@nestjs/common'
import { CategoriasRepository } from './categorias.repository'
import { CriarCategoriaDto } from './dto/criar-categoria.dto'

@Injectable()
export class CategoriasService {
  constructor(private categoriasRepository: CategoriasRepository) {}

  async listar() {
    return await this.categoriasRepository.listar()
  }

  async buscarPorId(id: number) {
    const categoria = await this.categoriasRepository.buscarPorId(id)
    if (!categoria) {
      throw new NotFoundException(`Categoria ${id} não encontrada`)
    }
    return categoria
  }

  async criar(dados: CriarCategoriaDto) {
    return await this.categoriasRepository.salvar(dados)
  }
}
