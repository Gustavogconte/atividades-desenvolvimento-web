import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AutoresModule } from './autores/autores.module'
import { CategoriasModule } from './categorias/categorias.module'
import { LogMiddleware } from './comum/log.middleware'
import { EmprestimosModule } from './emprestimos/emprestimos.module'
import { LeitoresModule } from './leitores/leitores.module'
import { LivrosModule } from './livros/livros.module'

@Module({
  imports: [
    // carrega o .env antes de montar a conexao
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),
    AutoresModule,
    CategoriasModule,
    LivrosModule,
    LeitoresModule,
    EmprestimosModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LogMiddleware).forRoutes('*')
  }
}
