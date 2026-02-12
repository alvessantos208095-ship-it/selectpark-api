import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Empresa } from '../empresa/empresa.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  senha: string;

  @Column({ default: 'ADMIN' })
  perfil: 'ADMIN' | 'OPERADOR';

  @ManyToOne(() => Empresa, empresa => empresa.usuarios)
  empresa: Empresa;
}
