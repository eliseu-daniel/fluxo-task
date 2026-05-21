import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubtarefaDto } from './dto/create-subtarefa.dto';

@Injectable()
export class SubtarefasService {
  constructor(private prisma: PrismaService) {}

  async create(tarefaPaiId: number, dto: CreateSubtarefaDto) {
    if (tarefaPaiId === dto.tarefaFilhaId) throw new BadRequestException('Uma tarefa não pode ser subtarefa de si mesma');

    const [pai, filha] = await Promise.all([
      this.prisma.tarefa.findUnique({ where: { id: tarefaPaiId } }),
      this.prisma.tarefa.findUnique({ where: { id: dto.tarefaFilhaId } }),
    ]);
    if (!pai) throw new NotFoundException('Tarefa pai não encontrada');
    if (!filha) throw new NotFoundException('Tarefa filha não encontrada');

    return this.prisma.subtarefa.create({ data: { tarefaPaiId, tarefaFilhaId: dto.tarefaFilhaId } });
  }

  async findAll(tarefaPaiId: number) {
    return this.prisma.subtarefa.findMany({
      where: { tarefaPaiId },
      include: { tarefaFilha: { select: { id: true, titulo: true, status: true } } },
    });
  }

  async remove(id: number) {
    const sub = await this.prisma.subtarefa.findUnique({ where: { id } });
    if (!sub) throw new NotFoundException('Subtarefa não encontrada');
    return this.prisma.subtarefa.delete({ where: { id } });
  }
}
