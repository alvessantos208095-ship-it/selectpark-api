import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event, TipoEvento } from './event.entity';
import { Empresa } from '../empresa/empresa.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly repo: Repository<Event>,

    @InjectRepository(Empresa)
    private readonly empresaRepo: Repository<Empresa>,
  ) {}

  // 🔹 Buscar evento por ID
  async findById(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['empresa'],
    });
  }

  // 🔹 Listar eventos da empresa do usuário
  async findAllByEmpresa(empresaId: number) {
    return this.repo.find({
      where: {
        empresa: { id: empresaId },
      },
      order: { id: 'DESC' },
    });
  }

  // 🔹 Criar evento vinculado à empresa
  async create(
    empresaId: number,
    data: {
      nome: string;
      tipo: TipoEvento;
    },
  ) {
    const empresa = await this.empresaRepo.findOne({
      where: { id: empresaId },
    });

    if (!empresa) {
      throw new NotFoundException('Empresa não encontrada');
    }

    const event = this.repo.create({
      nome: data.nome,
      tipo: data.tipo,
      status: 'ABERTO',
      empresa,
    });

    return this.repo.save(event);
  }

  // 🔹 Fechar evento
  async close(id: number, empresaId: number) {
    const event = await this.repo.findOne({
      where: {
        id,
        empresa: { id: empresaId },
      },
      relations: ['empresa'],
    });

    if (!event) {
      throw new NotFoundException('Evento não encontrado');
    }

    event.status = 'FECHADO';

    return this.repo.save(event);
  }
}
