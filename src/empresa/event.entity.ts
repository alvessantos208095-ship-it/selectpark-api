import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Empresa } from '../empresa/empresa.entity';

@Entity()
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column()
  tipo: 'PLACA' | 'PRISMA' | 'TICKET';

  @Column()
  cobranca: 'ENTRADA' | 'SAIDA';

  @Column('float')
  preco: number;

  @Column()
  horas: number;

  @Column({ default: 'ABERTO' })
  status: 'ABERTO' | 'FECHADO';

  @ManyToOne(() => Empresa, empresa => empresa.eventos)
  empresa: Empresa;
}
