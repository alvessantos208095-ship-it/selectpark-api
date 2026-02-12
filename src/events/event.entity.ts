import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Empresa } from '../empresa/empresa.entity';
import { Entry } from '../entries/entry.entity';

export enum TipoEvento {
  PLACA = 'PLACA',
  PRISMA = 'PRISMA',
  TICKET = 'TICKET',
}

@Entity()
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({
    type: 'text',
  })
  tipo: TipoEvento;

  @Column({ default: 'ABERTO' })
  status: string;

  @ManyToOne(() => Empresa, empresa => empresa.eventos)
  empresa: Empresa;

  @OneToMany(() => Entry, entry => entry.event)
  entries: Entry[];
}
