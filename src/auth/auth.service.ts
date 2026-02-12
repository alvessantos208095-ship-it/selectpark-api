import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, senha: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user || user.senha !== senha) {
      throw new UnauthorizedException('Login inválido');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      perfil: user.perfil,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
