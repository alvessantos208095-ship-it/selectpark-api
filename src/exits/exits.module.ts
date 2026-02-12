import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exit } from './exit.entity';
import { ExitsService } from './exits.service';
import { ExitsController } from './exits.controller';
import { EntriesModule } from '../entries/entries.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Exit]),
    EntriesModule,
  ],
  controllers: [ExitsController],
  providers: [ExitsService],
  exports: [ExitsService],
})
export class ExitsModule {}
