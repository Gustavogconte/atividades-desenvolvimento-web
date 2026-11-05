import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Livro } from '../livros/livro.entity'

@Entity('categorias')
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ length: 100 })
  nome: string

  @OneToMany(() => Livro, (livro) => livro.categoria)
  livros: Livro[]
}
