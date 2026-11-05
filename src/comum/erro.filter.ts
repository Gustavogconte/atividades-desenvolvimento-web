import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common'
import { Request, Response } from 'express'

const codigosPadrao: Record<number, string> = {
  400: 'REQUISICAO_INVALIDA',
  404: 'NAO_ENCONTRADO',
  409: 'CONFLITO',
}

@Catch()
export class ErroFilter implements ExceptionFilter {
  private logger = new Logger('Erro')

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const req = ctx.getRequest<Request>()
    const res = ctx.getResponse<Response>()

    let status = 500
    let codigo = 'ERRO_INTERNO'
    let mensagem = 'Erro interno no servidor'

    if (exception instanceof HttpException) {
      status = exception.getStatus()
      codigo = (exception as any).codigo ?? codigosPadrao[status] ?? 'ERRO'

      const resposta = exception.getResponse()
      if (typeof resposta === 'string') {
        mensagem = resposta
      } else {
        const msg = (resposta as any).message
        // o ValidationPipe manda uma lista de mensagens
        mensagem = Array.isArray(msg) ? msg.join(', ') : msg
      }
    } else {
      // erro que nao era esperado, o detalhe fica so no log
      this.logger.error(exception instanceof Error ? exception.stack : exception)
    }

    res.status(status).json({
      sucesso: false,
      erro: { status, codigo, mensagem },
      caminho: req.originalUrl,
      timestamp: new Date().toISOString(),
    })
  }
}
