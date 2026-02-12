import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/events.module';
import { EntriesModule } from './entries/entries.module';
import { ExitsModule } from './exits/exits.module';
import { CashModule } from './cash/cash.module';

import { EmpresaModule } from './empresa/empresa.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'selectpark.db',
      autoLoadEntities: true,
      synchronize: true,
    }),

    EmpresaModule,
    UsersModule,
    AuthModule,
    EventsModule,
    EntriesModule,
    ExitsModule,
    CashModule,
  ],
})
export class AppModule {}
