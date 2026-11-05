import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
import { Leitor } from '../leitores/leitor.entity'
import { Livro } from '../livros/livro.entity'

@Entity('emprestimos')
export class Emprestimo {
  @PrimaryGeneratedColumn()
  id: number

  // se o livro for excluido o historico dele vai junto
  @ManyToOne(() => Livro, (livro) => livro.emprestimos, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'livro_id' })
  livro: Livro

  @ManyToOne(() => Leitor, (leitor) => leitor.emprestimos, { nullable: false })
  @JoinColumn({ name: 'leitor_id' })
  leitor: Leitor

  @Column({ name: 'data_retirada', type: 'date' })
  dataRetirada: string

  @Column({ name: 'data_prevista', type: 'date' })
  dataPrevista: string

  // fica null enquanto o livro nao voltou
  @Column({ name: 'data_devolucao', type: 'date', nullable: true })
  dataDevolucao: string | null

  // o postgres devolve decimal como string, entao converte pra number
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    transformer: { to: (valor: number) => valor, from: (valor: string) => Number(valor) },
  })
  multa: number
}
