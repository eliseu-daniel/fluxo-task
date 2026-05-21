import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHoraDto } from './dto/create-hora.dto';

@Injectable()
export class HorasService {
  constructor(private prisma: PrismaService) {}

  async create(tarefaId: number, dto: CreateHoraDto, usuarioId: number) {
    const tarefa = await this.prisma.tarefa.findUnique({ where: { id: tarefaId } });
    if (!tarefa) throw new NotFoundException('Tarefa não encontrada');

    return this.prisma.horaTrabalhada.create({
      data: {
        tarefaId,
        usuarioId,
        inicio: new Date(dto.inicio),
        pausa: dto.pausa ? new Date(dto.pausa) : null,
        termino: dto.termino ? new Date(dto.termino) : null,
      },
    });
  }

  async findAll(tarefaId: number) {
    return this.prisma.horaTrabalhada.findMany({
      where: { tarefaId },
      include: { usuario: { select: { id: true, nome: true } } },
      orderBy: { inicio: 'desc' },
    });
  }

  async findByUser(usuarioId: number) {
    return this.prisma.horaTrabalhada.findMany({
      where: { usuarioId },
      include: { tarefa: { select: { id: true, titulo: true } } },
      orderBy: { inicio: 'desc' },
    });
  }

  async update(id: number, dto: Partial<CreateHoraDto>) {
    const hora = await this.prisma.horaTrabalhada.findUnique({ where: { id } });
    if (!hora) throw new NotFoundException('Registro não encontrado');

    return this.prisma.horaTrabalhada.update({
      where: { id },
      data: {
        ...(dto.inicio && { inicio: new Date(dto.inicio) }),
        ...(dto.pausa && { pausa: new Date(dto.pausa) }),
        ...(dto.termino && { termino: new Date(dto.termino) }),
      },
    });
  }
}
