import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StatusTarefa } from '@prisma/client';
import { CreateTarefaDto, UpdateTarefaDto } from './dto/create-tarefa.dto';

@Injectable()
export class TarefasService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTarefaDto, usuarioId: number) {
    const { etiquetasIds, ...data } = dto;
    return this.prisma.tarefa.create({
      data: {
        ...data,
        prazo: dto.prazo ? new Date(dto.prazo) : undefined,
        criadorId: usuarioId,
        etiquetas: etiquetasIds?.length
          ? { create: etiquetasIds.map((id) => ({ etiquetaId: id })) }
          : undefined,
      },
      include: { etiquetas: { include: { etiqueta: true } }, criador: { select: { id: true, nome: true } } },
    });
  }

  async findAll(filters?: { status?: string; setorId?: number; responsavelId?: number; prioridade?: string }) {
    const where: any = {};
    if (filters?.status) where.status = filters.status;
    if (filters?.setorId) where.setorId = filters.setorId;
    if (filters?.responsavelId) where.responsavelId = filters.responsavelId;
    if (filters?.prioridade) where.prioridade = filters.prioridade;

    return this.prisma.tarefa.findMany({
      where,
      include: {
        criador: { select: { id: true, nome: true } },
        responsavel: { select: { id: true, nome: true } },
        setor: { select: { id: true, nome: true } },
        etiquetas: { include: { etiqueta: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const tarefa = await this.prisma.tarefa.findUnique({
      where: { id },
      include: {
        criador: { select: { id: true, nome: true } },
        responsavel: { select: { id: true, nome: true } },
        setor: { select: { id: true, nome: true } },
        etiquetas: { include: { etiqueta: true } },
        checklists: { orderBy: { posicao: 'asc' } },
        comentarios: {
          include: { usuario: { select: { id: true, nome: true } }, mencoes: { include: { usuario: { select: { id: true, nome: true } } } } },
          orderBy: { createdAt: 'asc' },
        },
        anexos: true,
        dependencias: { include: { dependeDe: { select: { id: true, titulo: true, status: true } } } },
        dependeDe: { include: { tarefa: { select: { id: true, titulo: true, status: true } } } },
        historico: { include: { usuario: { select: { id: true, nome: true } } }, orderBy: { createdAt: 'desc' } },
      },
    });
    if (!tarefa) throw new NotFoundException('Tarefa não encontrada');
    return tarefa;
  }

  async update(id: number, dto: UpdateTarefaDto) {
    await this.findOne(id);
    const { etiquetasIds, ...data } = dto;

    if (etiquetasIds !== undefined) {
      await this.prisma.tarefaEtiqueta.deleteMany({ where: { tarefaId: id } });
      if (etiquetasIds.length > 0) {
        await this.prisma.tarefaEtiqueta.createMany({
          data: etiquetasIds.map((etiquetaId) => ({ tarefaId: id, etiquetaId })),
        });
      }
    }

    return this.prisma.tarefa.update({
      where: { id },
      data: {
        ...data,
        prazo: dto.prazo ? new Date(dto.prazo) : undefined,
      },
      include: {
        criador: { select: { id: true, nome: true } },
        responsavel: { select: { id: true, nome: true } },
        setor: { select: { id: true, nome: true } },
        etiquetas: { include: { etiqueta: true } },
      },
    });
  }

  async remover(id: number) {
    await this.findOne(id);
    return this.prisma.tarefa.delete({ where: { id } });
  }

  async assumir(id: number, usuarioId: number) {
    const tarefa = await this.findOne(id);
    if (tarefa.responsavelId) throw new BadRequestException('Tarefa já possui responsável');
    return this.prisma.tarefa.update({
      where: { id },
      data: { responsavelId: usuarioId, status: 'em_andamento' },
      include: { responsavel: { select: { id: true, nome: true } } },
    });
  }

  async liberar(id: number) {
    await this.findOne(id);
    return this.prisma.tarefa.update({
      where: { id },
      data: { responsavelId: null, status: 'disponiveis' },
    });
  }

  async atualizarStatus(id: number, status: StatusTarefa) {
    await this.findOne(id);

    if (status === 'bloqueadas') {
      const dependencias = await this.prisma.dependencia.findMany({ where: { tarefaId: id } });
      if (dependencias.length > 0) {
        const pendentes = await this.prisma.tarefa.count({
          where: { id: { in: dependencias.map((d) => d.dependeDeId) }, status: { not: 'concluidas' } },
        });
        if (pendentes > 0) throw new BadRequestException('Existem dependências pendentes');
      }
    }

    return this.prisma.tarefa.update({
      where: { id },
      data: { status },
      include: { responsavel: { select: { id: true, nome: true } } },
    });
  }

  async atualizarProgresso(id: number, percentual: number) {
    await this.findOne(id);
    const data: any = { percentual };
    if (percentual === 100) data.status = 'concluidas';
    return this.prisma.tarefa.update({ where: { id }, data });
  }

  async buscar(query: string) {
    return this.prisma.tarefa.findMany({
      where: {
        OR: [
          { titulo: { contains: query, mode: 'insensitive' } },
          { descricao: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        criador: { select: { id: true, nome: true } },
        responsavel: { select: { id: true, nome: true } },
        setor: { select: { id: true, nome: true } },
        etiquetas: { include: { etiqueta: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
