import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TipoEvento } from './event.entity';

@Controller('events')
@UseGuards(JwtAuthGuard)
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  // 🔹 Listar eventos da empresa logada
  @Get()
  findAll(@Request() req) {
    const empresaId = req.user.empresaId;

    return this.eventsService.findAllByEmpresa(empresaId);
  }

  // 🔹 Criar novo evento
  @Post()
  create(
    @Request() req,
    @Body()
    body: {
      nome: string;
      tipo: TipoEvento;
    },
  ) {
    const empresaId = req.user.empresaId;

    return this.eventsService.create(empresaId, body);
  }

  // 🔹 Fechar evento
  @Patch(':id/close')
  close(@Request() req, @Param('id') id: string) {
    const empresaId = req.user.empresaId;

    return this.eventsService.close(Number(id), empresaId);
  }
}
