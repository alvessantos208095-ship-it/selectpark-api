import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CashService } from './cash.service';

@UseGuards(JwtAuthGuard)
@Controller('cash')
export class CashController {
  constructor(private readonly cashService: CashService) {}

  @Post('report')
  async gerarRelatorio(
    @Body() body: {
      eventId: number;
      responsavel: string;
      alimentacao?: number;
    },
    @Res() res: Response,
  ) {
    const filePath = await this.cashService.gerarRelatorio(body);

    return res.download(filePath);
  }

  @Get()
  async listar() {
    return this.cashService.findAll();
  }
}
