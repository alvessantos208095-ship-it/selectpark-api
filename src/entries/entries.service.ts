import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Entry } from './entry.entity';
import { EventsService } from '../events/events.service';

@Injectable()
export class EntriesService {
  constructor(
    @InjectRepository(Entry)
    private readonly repo: Repository<Entry>,
    private readonly eventsService: EventsService,
  ) {}

  // 🔹 CRIAR ENTRADA
  async create(eventId: number, data: any) {
    const event = await this.eventsService.findById(eventId);

    if (!event) {
      throw new BadRequestException('Evento não encontrado');
    }

    const entry = this.repo.create({
      event,
      placa: data.placa ?? null,
      prisma: data.prisma ?? null,
      ticket: data.ticket ?? null,
    });

    return this.repo.save(entry);
  }

  // 🔹 LISTAR TODAS
  async findAll() {
    return this.repo.find({
      relations: ['event'],
    });
  }

  // 🔹 BUSCAR POR ID (🔥 ESSE RESOLVE SEU ERRO)
  async findById(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['event'],
    });
  }

  // 🔹 LISTAR POR EVENTO
  async findAllByEvent(eventId: number) {
    return this.repo.find({
      where: {
        event: {
          id: eventId,
        },
      },
      relations: ['event'],
    });
  }
}
