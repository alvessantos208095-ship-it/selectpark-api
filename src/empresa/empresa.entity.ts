import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Event } from '../events/event.entity';

@Entity()
export class Empresa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ default: true })
  ativo: boolean;

  @Column({ type: 'date', nullable: true })
  vencimento: Date;

  @OneToMany(() => User, user => user.empresa)
  usuarios: User[];

  @OneToMany(() => Event, event => event.empresa)
  eventos: Event[];
}
