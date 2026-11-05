import { Body, Controller, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common'
import { CriarLeitorDto } from './dto/criar-leitor.dto'
import { FiltroEmprestimosDto } from './dto/filtro-emprestimos.dto'
import { LeitoresService } from './leitores.service'

@Controller('leitores')
export class LeitoresController {
  constructor(private leitoresService: LeitoresService) {}

  @Get()
  listar() {
    return this.leitoresService.listar()
  }

  @Post()
  criar(@Body() dados: CriarLeitorDto) {
    return this.leitoresService.criar(dados)
  }

  @Get(':id/emprestimos')
  listarEmprestimos(@Param('id', ParseIntPipe) id: number, @Query() filtro: FiltroEmprestimosDto) {
    return this.leitoresService.listarEmprestimos(id, filtro.status)
  }
}
