import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CriarAutorDto {
  @IsString({ message: 'nome deve ser um texto' })
  @IsNotEmpty({ message: 'nome é obrigatório' })
  @MaxLength(150, { message: 'nome pode ter no máximo 150 caracteres' })
  nome: string
}
