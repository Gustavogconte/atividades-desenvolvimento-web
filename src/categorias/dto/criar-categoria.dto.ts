import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CriarCategoriaDto {
  @IsString({ message: 'nome deve ser um texto' })
  @IsNotEmpty({ message: 'nome é obrigatório' })
  @MaxLength(100, { message: 'nome pode ter no máximo 100 caracteres' })
  nome: string
}
