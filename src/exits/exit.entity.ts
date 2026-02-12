import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Entry } from '../entries/entry.entity';

@Entity()
export class Exit {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Entry, { eager: true })
  entry: Entry;

  @Column()
  tempoMinutos: number;

  @Column('float')
  valor: number;

  @CreateDateColumn()
  saidaEm: Date;
}
