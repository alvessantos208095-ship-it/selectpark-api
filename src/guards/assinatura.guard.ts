import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { EmpresasService } from '../empresa/empresa.service';

@Injectable()
export class AssinaturaGuard implements CanActivate {
  constructor(private empresasService: EmpresasService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const empresaId = request.user?.empresaId;

    if (!empresaId) return false;

    const empresa = await this.empresasService.findById(empresaId);

    if (!empresa) return false;

    if (!empresa.ativo) {
      return false;
    }

    if (
      empresa.vencimento &&
      new Date() > new Date(empresa.vencimento)
    ) {
      return false;
    }

    return true;
  }
}
