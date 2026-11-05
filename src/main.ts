import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ErroFilter } from './comum/erro.filter'
import { RespostaInterceptor } from './comum/resposta.interceptor'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )
  app.useGlobalFilters(new ErroFilter())
  app.useGlobalInterceptors(new RespostaInterceptor())

  const porta = process.env.PORT ?? 3000
  await app.listen(porta)
  console.log(`API rodando em http://localhost:${porta}`)
}

bootstrap()
