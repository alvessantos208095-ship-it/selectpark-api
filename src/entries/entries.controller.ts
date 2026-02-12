import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EntriesService } from './entries.service';
import { EventsService } from '../events/events.service';

@UseGuards(JwtAuthGuard)
@Controller('entries')
export class EntriesController {
  constructor(
    private readonly entriesService: EntriesService,
    private readonly eventsService: EventsService,
  ) {}

  // 🔹 LISTAR ENTRADAS
  @Get()
  async findAll() {
    return this.entriesService.findAll();
  }

  // 🔹 CRIAR ENTRADA
  @Post()
  async create(@Body() body: any) {
    const { eventId, placa, prisma, ticket } = body;

    if (!eventId) {
      throw new NotFoundException('eventId é obrigatório');
    }

    const event = await this.eventsService.findById(eventId);

    if (!event) {
      throw new NotFoundException('Evento não encontrado');
    }

    return this.entriesService.create(event.id, {
      placa,
      prisma,
      ticket,
    });
  }
}
