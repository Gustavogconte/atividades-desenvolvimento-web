import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Autor } from './autor.entity'

@Injectable()
export class AutoresRepository {
  constructor(@InjectRepository(Autor) private repo: Repository<Autor>) {}

  listar() {
    return this.repo.find({ order: { nome: 'ASC' } })
  }

  buscarPorId(id: number) {
    return this.repo.findOneBy({ id })
  }

  salvar(autor: Partial<Autor>) {
    return this.repo.save(this.repo.create(autor))
  }
}
