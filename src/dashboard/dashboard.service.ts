import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async gestor() {
    const [tarefasAbertas, tarefasConcluidas, tarefasAtrasadas, vencendoHoje] = await Promise.all([
      this.prisma.tarefa.count({ where: { status: { not: 'concluidas' } } }),
      this.prisma.tarefa.count({ where: { status: 'concluidas' } }),
      this.prisma.tarefa.count({ where: { prazo: { lt: new Date() }, status: { not: 'concluidas' } } }),
      this.prisma.tarefa.count({ where: { prazo: new Date(), status: { not: 'concluidas' } } }),
    ]);

    const produtividadeFuncionarios = await this.prisma.usuario.findMany({
      where: { tipo: 'funcionario', status: 'ativo' },
      select: {
        id: true,
        nome: true,
        _count: { select: { tarefasResponsavel: true } },
      },
    });

    return { tarefasAbertas, tarefasConcluidas, tarefasAtrasadas, vencendoHoje, produtividadeFuncionarios };
  }

  async funcionario(usuarioId: number) {
    const [minhasTarefas, tarefasDisponiveis, vencendoHoje, concluidas] = await Promise.all([
      this.prisma.tarefa.count({ where: { responsavelId: usuarioId, status: { not: 'concluidas' } } }),
      this.prisma.tarefa.count({ where: { responsavelId: null, status: { in: ['backlog', 'disponiveis'] } } }),
      this.prisma.tarefa.count({
        where: { responsavelId: usuarioId, prazo: new Date(), status: { not: 'concluidas' } },
      }),
      this.prisma.tarefa.count({ where: { responsavelId: usuarioId, status: 'concluidas' } }),
    ]);

    return { minhasTarefas, tarefasDisponiveis, vencendoHoje, concluidas };
  }
}
