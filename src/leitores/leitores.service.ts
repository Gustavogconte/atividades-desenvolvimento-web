import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { CriarLeitorDto } from './dto/criar-leitor.dto'
import { LeitoresRepository } from './leitores.repository'

@Injectable()
export class LeitoresService {
  constructor(private leitoresRepository: LeitoresRepository) {}

  async listar() {
    return await this.leitoresRepository.listar()
  }

  async buscarPorId(id: number) {
    const leitor = await this.leitoresRepository.buscarPorId(id)
    if (!leitor) {
      throw new NotFoundException(`Leitor ${id} não encontrado`)
    }
    return leitor
  }

  async criar(dados: CriarLeitorDto) {
    const existe = await this.leitoresRepository.buscarPorMatricula(dados.matricula)
    if (existe) {
      throw new ConflictException(`Já existe um leitor com a matrícula ${dados.matricula}`)
    }

    return await this.leitoresRepository.salvar(dados)
  }

  async listarEmprestimos(id: number, status?: string) {
    await this.buscarPorId(id)
    return await this.leitoresRepository.listarEmprestimos(id, status)
  }
}
