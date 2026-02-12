import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard';

@Controller()
export class AppController {
  @Get()
  home() {
    return { status: 'ok' };
  }

  @UseGuards(JwtAuthGuard)
  @Get('protegido')
  protegido(@Req() req) {
    return {
      message: 'Acesso autorizado',
      user: req.user,
    };
  }
}
