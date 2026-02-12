import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Event } from '../events/event.entity';

@Entity()
export class Entry {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Event, event => event.entries, { eager: true })
  event: Event;

  @Column({ nullable: true })
  placa: string;

  @Column({ nullable: true })
  prisma: number;

  @Column({ nullable: true })
  ticket: string;

  @CreateDateColumn()
  entradaEm: Date;
}
