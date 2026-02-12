import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cash } from './cash.entity';
import { EventsService } from '../events/events.service';
import { EntriesService } from '../entries/entries.service';
import { ExitsService } from '../exits/exits.service';
import { gerarPdfFechamento } from '../reports/fechamento.report';



@Injectable()
export class CashService {
  constructor(
    @InjectRepository(Cash)
    private readonly repo: Repository<Cash>,
    private readonly eventsService: EventsService,
    private readonly entriesService: EntriesService,
    private readonly exitsService: ExitsService,
  ) {}

  async gerarRelatorio(data: {
    eventId: number;
    responsavel: string;
    alimentacao?: number;
  }) {
    const { eventId, responsavel } = data;

    const event = await this.eventsService.findById(eventId);
    if (!event) {
      throw new BadRequestException('Evento não encontrado');
    }

    const entradas = await this.entriesService.findAllByEvent(eventId);
    const saidas = await this.exitsService.findByEvent(eventId);

    if (!saidas || saidas.length === 0) {
      throw new BadRequestException('Nenhuma saída encontrada');
    }

    const totalEntradas = entradas.length;
    const totalBruto = saidas.reduce((sum, s) => sum + s.valor, 0);
    const alimentacao = data.alimentacao || 0;
    const totalDespesas = alimentacao;
    const totalLiquido = totalBruto - totalDespesas;

    const ultimo = await this.repo.find({
      order: { id: 'DESC' },
      take: 1,
    });

    const numeroRelatorio =
      ultimo.length > 0 ? ultimo[0].numeroRelatorio + 1 : 1;

    const codigoInterno = `EVT-${eventId
      .toString()
      .padStart(4, '0')}-${new Date().getFullYear()}`;

    const fechamento = {
      numeroRelatorio,
      codigoInterno,
      evento: { nome: event.nome },
      responsavel,
      totalEntradas,
      totalBruto,
      alimentacao,
      totalDespesas,
      totalLiquido,
      funcionarios: [],
    };

    const filePath = gerarPdfFechamento(fechamento);

    const cash = this.repo.create({
      numeroRelatorio,
      codigoInterno,
      eventId,
      responsavel,
      totalEntradas,
      totalBruto,
      alimentacao,
      totalDespesas,
      totalLiquido,
      funcionarios: [],
    });

    await this.repo.save(cash);

    return filePath;
  }

  async findAll() {
    return this.repo.find({
      order: { id: 'DESC' },
    });
  }
}
