import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';
import { ExitsService } from './exits.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('exits')
@UseGuards(JwtAuthGuard)
export class ExitsController {
  constructor(private readonly exitsService: ExitsService) {}

  @Post()
  create(@Body() body: { entryId: number; valor: number }) {
    return this.exitsService.create(body.entryId, body.valor);
  }

  @Get()
  findAll() {
    return this.exitsService.findAll();
  }
}
