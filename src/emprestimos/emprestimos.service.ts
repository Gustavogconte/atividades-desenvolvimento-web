import { Injectable, NotFoundException } from '@nestjs/common'
import { diferencaEmDias, hoje, somarDias } from '../comum/datas'
import { JaDevolvidoException } from '../comum/excecoes/ja-devolvido.exception'
import { LimiteEmprestimosException } from '../comum/excecoes/limite-emprestimos.exception'
import { SemExemplarException } from '../comum/excecoes/sem-exemplar.exception'
import { LeitoresService } from '../leitores/leitores.service'
import { LivrosService } from '../livros/livros.service'
import { CriarEmprestimoDto } from './dto/criar-emprestimo.dto'
import { EmprestimosRepository } from './emprestimos.repository'

const LIMITE_POR_LEITOR = 3
const DIAS_EMPRESTIMO = 14
const MULTA_POR_DIA = 1

@Injectable()
export class EmprestimosService {
  constructor(
    private emprestimosRepository: EmprestimosRepository,
    private livrosService: LivrosService,
    private leitoresService: LeitoresService,
  ) {}

  async buscarPorId(id: number) {
    const emprestimo = await this.emprestimosRepository.buscarPorId(id)
    if (!emprestimo) {
      throw new NotFoundException(`Empréstimo ${id} não encontrado`)
    }
    return emprestimo
  }

  async criar(dados: CriarEmprestimoDto) {
    const livro = await this.livrosService.buscarPorId(dados.livroId)
    const leitor = await this.leitoresService.buscarPorId(dados.leitorId)

    // R1 - precisa ter exemplar sobrando
    const abertosDoLivro = await this.emprestimosRepository.contarAbertosDoLivro(livro.id)
    if (livro.exemplares - abertosDoLivro <= 0) {
      throw new SemExemplarException(livro.id)
    }

    // R2 - no maximo 3 emprestimos em aberto por leitor
    const abertosDoLeitor = await this.emprestimosRepository.contarAbertosDoLeitor(leitor.id)
    if (abertosDoLeitor >= LIMITE_POR_LEITOR) {
      throw new LimiteEmprestimosException(leitor.id, LIMITE_POR_LEITOR)
    }

    // R3 - a data prevista quem calcula e a API
    const dataRetirada = hoje()

    return await this.emprestimosRepository.salvar({
      livro,
      leitor,
      dataRetirada,
      dataPrevista: somarDias(dataRetirada, DIAS_EMPRESTIMO),
      dataDevolucao: null,
      multa: 0,
    })
  }

  async devolver(id: number) {
    const emprestimo = await this.buscarPorId(id)

    // R5
    if (emprestimo.dataDevolucao) {
      throw new JaDevolvidoException(id)
    }

    emprestimo.dataDevolucao = hoje()

    // R4 - R$ 1,00 por dia de atraso
    const diasAtraso = diferencaEmDias(emprestimo.dataPrevista, emprestimo.dataDevolucao)
    emprestimo.multa = diasAtraso > 0 ? diasAtraso * MULTA_POR_DIA : 0

    return await this.emprestimosRepository.salvar(emprestimo)
  }
}
