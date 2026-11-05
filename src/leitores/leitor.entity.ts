import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Emprestimo } from '../emprestimos/emprestimo.entity'

@Entity('leitores')
export class Leitor {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ length: 150 })
  nome: string

  @Column({ length: 20, unique: true })
  matricula: string

  @Column({ length: 150 })
  email: string

  @OneToMany(() => Emprestimo, (emprestimo) => emprestimo.leitor)
  emprestimos: Emprestimo[]
}
