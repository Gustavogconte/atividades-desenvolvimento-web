import { HttpException, HttpStatus } from '@nestjs/common'

export class LimiteEmprestimosException extends HttpException {
  codigo = 'LIMITE_EMPRESTIMOS'

  constructor(leitorId: number, limite: number) {
    super(`Leitor ${leitorId} já tem ${limite} empréstimos em aberto`, HttpStatus.CONFLICT)
  }
}
