import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { map } from 'rxjs'

// coloca toda resposta de sucesso no formato { sucesso, dados }
@Injectable()
export class RespostaInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      map((dados) => ({
        sucesso: true,
        dados,
      })),
    )
  }
}
