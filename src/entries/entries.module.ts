import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Entry } from './entry.entity';
import { EntriesService } from './entries.service';
import { EntriesController } from './entries.controller';
import { EventsModule } from '../events/events.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Entry]),
    EventsModule,
  ],
  controllers: [EntriesController],
  providers: [EntriesService],
  exports: [EntriesService], // 🔴 OBRIGATÓRIO
})
export class EntriesModule {}
