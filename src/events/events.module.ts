import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsService } from './events.service';
import { EventsController } from './events.controller';
import { Event } from './event.entity';
import { Empresa } from '../empresa/empresa.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Event, Empresa]), // ✅ AQUI ESTÁ A CORREÇÃO
  ],
  controllers: [EventsController],
  providers: [EventsService],
  exports: [EventsService],
})
export class EventsModule {}
