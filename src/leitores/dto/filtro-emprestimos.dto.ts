import { IsIn, IsOptional } from 'class-validator'

export class FiltroEmprestimosDto {
  @IsOptional()
  @IsIn(['aberto', 'devolvido'], { message: 'status deve ser aberto ou devolvido' })
  status?: string
}
