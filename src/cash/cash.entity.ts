import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Cash {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  numeroRelatorio: number;

  @Column()
  codigoInterno: string;

  @Column()
  eventId: number;

  @Column()
  responsavel: string;

  @Column()
  totalEntradas: number;

  @Column('float')
  totalBruto: number;

  @Column('float')
  alimentacao: number;

  @Column('float')
  totalDespesas: number;

  @Column('float')
  totalLiquido: number;

  @Column('simple-json')
  funcionarios: { nome: string; funcao: string; valor: number }[];

  @CreateDateColumn()
  criadoEm: Date;
}
