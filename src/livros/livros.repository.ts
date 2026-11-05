import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { FiltroLivrosDto } from './dto/filtro-livros.dto'
import { Livro } from './livro.entity'

// conta os emprestimos em aberto de cada livro, usado no filtro de disponivel
const EM_ABERTO =
  '(SELECT COUNT(*) FROM emprestimos e WHERE e.livro_id = livro.id AND e.data_devolucao IS NULL)'

@Injectable()
export class LivrosRepository {
  constructor(@InjectRepository(Livro) private repo: Repository<Livro>) {}

  listar(filtro: FiltroLivrosDto) {
    const query = this.repo
      .createQueryBuilder('livro')
      .leftJoinAndSelect('livro.autor', 'autor')
      .leftJoinAndSelect('livro.categoria', 'categoria')
      .orderBy('livro.titulo', 'ASC')

    if (filtro.categoria) {
      query.andWhere('categoria.id = :categoria', { categoria: filtro.categoria })
    }

    if (filtro.autor) {
      query.andWhere('autor.id = :autor', { autor: filtro.autor })
    }

    // disponivel = tem mais exemplares do que emprestimos em aberto
    if (filtro.disponivel === 'true') {
      query.andWhere(`livro.exemplares > ${EM_ABERTO}`)
    } else if (filtro.disponivel === 'false') {
      query.andWhere(`livro.exemplares <= ${EM_ABERTO}`)
    }

    return query.getMany()
  }

  buscarPorId(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: { autor: true, categoria: true },
    })
  }

  salvar(livro: Partial<Livro>) {
    return this.repo.save(livro)
  }

  async remover(livro: Livro) {
    await this.repo.remove(livro)
  }

  contarEmprestimosAbertos(livroId: number) {
    return this.repo
      .createQueryBuilder('livro')
      .innerJoin('livro.emprestimos', 'emprestimo')
      .where('livro.id = :livroId', { livroId })
      .andWhere('emprestimo.dataDevolucao IS NULL')
      .getCount()
  }
}
