import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LogsService {
  constructor(private prisma: PrismaService) {}

  async findAll(page = 1, limit = 50) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.logSistema.findMany({
        skip,
        take: limit,
        include: { usuario: { select: { id: true, nome: true, email: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.logSistema.count(),
    ]);
    return { data, total, page, limit };
  }

  async registrar(params: {
    usuarioId?: number;
    acao: string;
    entidade: string;
    entidadeId?: number;
    descricao?: string;
    dadosAntes?: any;
    dadosDepois?: any;
    ip?: string;
    userAgent?: string;
  }) {
    return this.prisma.logSistema.create({ data: params });
  }
}
