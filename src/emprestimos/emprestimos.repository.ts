import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { IsNull, Repository } from 'typeorm'
import { Emprestimo } from './emprestimo.entity'

@Injectable()
export class EmprestimosRepository {
  constructor(@InjectRepository(Emprestimo) private repo: Repository<Emprestimo>) {}

  buscarPorId(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: { livro: true, leitor: true },
    })
  }

  contarAbertosDoLivro(livroId: number) {
    return this.repo.countBy({ livro: { id: livroId }, dataDevolucao: IsNull() })
  }

  contarAbertosDoLeitor(leitorId: number) {
    return this.repo.countBy({ leitor: { id: leitorId }, dataDevolucao: IsNull() })
  }

  salvar(emprestimo: Partial<Emprestimo>) {
    return this.repo.save(emprestimo)
  }
}
