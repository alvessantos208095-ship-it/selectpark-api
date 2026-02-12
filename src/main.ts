import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { RolesGuard } from './auth/roles.guard';
import { Reflector } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permitir acesso externo (rede)
  app.enableCors();

  // Validação automática DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // 🔐 Guard global de PERFIL
  app.useGlobalGuards(
    new RolesGuard(app.get(Reflector)),
  );

  const PORT = process.env.PORT || 3001;

  await app.listen(PORT, '0.0.0.0');

  console.log(`🚀 API rodando em http://localhost:${PORT}`);
}

bootstrap();
 