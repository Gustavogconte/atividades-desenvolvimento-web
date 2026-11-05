import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CriarLeitorDto {
  @IsString({ message: 'nome deve ser um texto' })
  @IsNotEmpty({ message: 'nome é obrigatório' })
  @MaxLength(150, { message: 'nome pode ter no máximo 150 caracteres' })
  nome: string

  @IsString({ message: 'matricula deve ser um texto' })
  @IsNotEmpty({ message: 'matricula é obrigatória' })
  @MaxLength(20, { message: 'matricula pode ter no máximo 20 caracteres' })
  matricula: string

  @IsEmail({}, { message: 'email inválido' })
  email: string
}
