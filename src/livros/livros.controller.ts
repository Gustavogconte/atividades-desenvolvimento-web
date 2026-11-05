import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common'
import { AtualizarLivroDto } from './dto/atualizar-livro.dto'
import { CriarLivroDto } from './dto/criar-livro.dto'
import { FiltroLivrosDto } from './dto/filtro-livros.dto'
import { LivrosService } from './livros.service'

@Controller('livros')
export class LivrosController {
  constructor(private livrosService: LivrosService) {}

  @Get()
  listar(@Query() filtro: FiltroLivrosDto) {
    return this.livrosService.listar(filtro)
  }

  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.livrosService.buscarPorId(id)
  }

  @Post()
  criar(@Body() dados: CriarLivroDto) {
    return this.livrosService.criar(dados)
  }

  @Patch(':id')
  atualizar(@Param('id', ParseIntPipe) id: number, @Body() dados: AtualizarLivroDto) {
    return this.livrosService.atualizar(id, dados)
  }

  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.livrosService.remover(id)
  }
}
