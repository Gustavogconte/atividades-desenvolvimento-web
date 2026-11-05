import { Type } from 'class-transformer'
import { IsIn, IsInt, IsOptional } from 'class-validator'

// filtros do GET /livros (vem tudo como texto na query, por isso o @Type)
export class FiltroLivrosDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'categoria deve ser o id da categoria' })
  categoria?: number

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'autor deve ser o id do autor' })
  autor?: number

  @IsOptional()
  @IsIn(['true', 'false'], { message: 'disponivel deve ser true ou false' })
  disponivel?: string
}
