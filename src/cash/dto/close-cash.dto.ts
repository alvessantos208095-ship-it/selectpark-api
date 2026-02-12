export class CloseCashDto {
  eventId: number;
  supervisor: string;

  funcionarios: {
    nome: string;
    funcao: string;
    valor: number;
  }[];

  alimentacao: number;
  observacao?: string;
}
