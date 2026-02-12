import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exit } from './exit.entity';
import { EntriesService } from '../entries/entries.service';

@Injectable()
export class ExitsService {
  constructor(
    @InjectRepository(Exit)
    private readonly repo: Repository<Exit>,
    private readonly entriesService: EntriesService,
  ) {}

  // 🔹 CRIAR SAÍDA
  async create(entryId: number, valor: number) {
    const entry = await this.entriesService.findById(entryId);

    if (!entry) {
      throw new BadRequestException('Entrada não encontrada');
    }

    const saidaEm = new Date();
    const entradaEm = new Date(entry.entradaEm);
    const tempoMinutos = Math.ceil(
      (saidaEm.getTime() - entradaEm.getTime()) / 60000,
    );

    const exit = this.repo.create({
      entry,
      tempoMinutos,
      valor,
      saidaEm,
    });

    return this.repo.save(exit);
  }

  // 🔹 LISTAR TODAS AS SAÍDAS
  async findAll() {
    return this.repo.find({
      relations: ['entry', 'entry.event'],
    });
  }

  // 🔹 LISTAR SAÍDAS POR EVENTO (✅ O QUE VOCÊ PEDIU)
  async findByEvent(eventId: number) {
    return this.repo.find({
      relations: ['entry', 'entry.event'],
      where: {
        entry: {
          event: {
            id: eventId,
          },
        },
      },
    });
  }
}
