import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator'

export class CriarLivroDto {
  @IsString({ message: 'titulo deve ser um texto' })
  @IsNotEmpty({ message: 'titulo é obrigatório' })
  @MaxLength(200, { message: 'titulo pode ter no máximo 200 caracteres' })
  titulo: string

  @IsOptional()
  @IsInt({ message: 'anoPublicacao deve ser um número inteiro' })
  anoPublicacao?: number

  @IsInt({ message: 'exemplares deve ser um número inteiro' })
  @Min(1, { message: 'exemplares deve ser no mínimo 1' })
  exemplares: number

  @IsInt({ message: 'autorId deve ser um número inteiro' })
  autorId: number

  @IsInt({ message: 'categoriaId deve ser um número inteiro' })
  categoriaId: number
}
