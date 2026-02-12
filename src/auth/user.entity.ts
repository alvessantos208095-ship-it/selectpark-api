import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Empresa } from '../empresa/empresa.entity';

export enum Perfil {
  ADMIN = 'ADMIN',
  OPERADOR = 'OPERADOR',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ unique: true })
  email: string;

  @Column()
  senha: string;

  @Column({
    type: 'text',
    default: Perfil.OPERADOR,
  })
  perfil: Perfil;

  @ManyToOne(() => Empresa, empresa => empresa.usuarios, { eager: true })
  empresa: Empresa;
}
