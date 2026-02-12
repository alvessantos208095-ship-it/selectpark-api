import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cash } from './cash.entity';
import { CashService } from './cash.service';
import { CashController } from './cash.controller';
import { EventsModule } from '../events/events.module';
import { EntriesModule } from '../entries/entries.module';
import { ExitsModule } from '../exits/exits.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Cash]),
    EventsModule,
    EntriesModule, // 🔴 AQUI ESTAVA O ERRO
    ExitsModule,
  ],
  controllers: [CashController],
  providers: [CashService],
})
export class CashModule {}
