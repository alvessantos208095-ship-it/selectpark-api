export class CreateEventDto {
  nome: string;
  tipo: 'PLACA' | 'PRISMA' | 'TICKET';
  cobranca: 'ENTRADA' | 'SAIDA';
  preco: number;
  horas: number;
}
