import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator'

// igual ao de criar, mas tudo opcional
export class AtualizarLivroDto {
  @IsOptional()
  @IsString({ message: 'titulo deve ser um texto' })
  @IsNotEmpty({ message: 'titulo não pode ser vazio' })
  @MaxLength(200, { message: 'titulo pode ter no máximo 200 caracteres' })
  titulo?: string

  @IsOptional()
  @IsInt({ message: 'anoPublicacao deve ser um número inteiro' })
  anoPublicacao?: number

  @IsOptional()
  @IsInt({ message: 'exemplares deve ser um número inteiro' })
  @Min(1, { message: 'exemplares deve ser no mínimo 1' })
  exemplares?: number

  @IsOptional()
  @IsInt({ message: 'autorId deve ser um número inteiro' })
  autorId?: number

  @IsOptional()
  @IsInt({ message: 'categoriaId deve ser um número inteiro' })
  categoriaId?: number
}
