import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Categoria } from './categoria.entity'

@Injectable()
export class CategoriasRepository {
  constructor(@InjectRepository(Categoria) private repo: Repository<Categoria>) {}

  listar() {
    return this.repo.find({ order: { nome: 'ASC' } })
  }

  buscarPorId(id: number) {
    return this.repo.findOneBy({ id })
  }

  salvar(categoria: Partial<Categoria>) {
    return this.repo.save(this.repo.create(categoria))
  }
}
