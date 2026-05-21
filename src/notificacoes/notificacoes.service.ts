import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificacoesService {
  constructor(private prisma: PrismaService) {}

  async findAll(usuarioId: number) {
    return this.prisma.notificacao.findMany({
      where: { usuarioId },
      include: { tarefa: { select: { id: true, titulo: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async marcarLida(id: number, usuarioId: number) {
    const notif = await this.prisma.notificacao.findFirst({ where: { id, usuarioId } });
    if (!notif) throw new NotFoundException('Notificação não encontrada');
    return this.prisma.notificacao.update({ where: { id }, data: { lida: true } });
  }

  async marcarTodasLidas(usuarioId: number) {
    await this.prisma.notificacao.updateMany({ where: { usuarioId, lida: false }, data: { lida: true } });
    return { message: 'Todas notificações marcadas como lidas' };
  }

  async contarNaoLidas(usuarioId: number) {
    const total = await this.prisma.notificacao.count({ where: { usuarioId, lida: false } });
    return { total };
  }

  async criar(usuarioId: number, tarefaId: number | null, mensagem: string, tipo?: string) {
    return this.prisma.notificacao.create({ data: { usuarioId, tarefaId, mensagem, tipo } });
  }
}
