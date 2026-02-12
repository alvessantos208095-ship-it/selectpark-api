import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  login(body: { email: string; senha: string }) {
    if (
      body.email === 'admin@selectpark.com' &&
      body.senha === '123456'
    ) {
      return {
        access_token: 'TOKEN_TESTE_OK',
        perfil: 'ADMIN',
      };
    }

    throw new UnauthorizedException('Usuário ou senha inválidos');
  }
}
