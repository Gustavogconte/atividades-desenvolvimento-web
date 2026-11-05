import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { FindOptionsWhere, IsNull, Not, Repository } from 'typeorm'
import { Emprestimo } from '../emprestimos/emprestimo.entity'
import { Leitor } from './leitor.entity'

@Injectable()
export class LeitoresRepository {
  constructor(
    @InjectRepository(Leitor) private repo: Repository<Leitor>,
    @InjectRepository(Emprestimo) private emprestimosRepo: Repository<Emprestimo>,
  ) {}

  listar() {
    return this.repo.find({ order: { nome: 'ASC' } })
  }

  buscarPorId(id: number) {
    return this.repo.findOneBy({ id })
  }

  buscarPorMatricula(matricula: string) {
    return this.repo.findOneBy({ matricula })
  }

  salvar(leitor: Partial<Leitor>) {
    return this.repo.save(this.repo.create(leitor))
  }

  listarEmprestimos(leitorId: number, status?: string) {
    const where: FindOptionsWhere<Emprestimo> = { leitor: { id: leitorId } }
    if (status === 'aberto') where.dataDevolucao = IsNull()
    if (status === 'devolvido') where.dataDevolucao = Not(IsNull())

    return this.emprestimosRepo.find({
      where,
      relations: { livro: true },
      order: { dataRetirada: 'DESC', id: 'DESC' },
    })
  }
}
