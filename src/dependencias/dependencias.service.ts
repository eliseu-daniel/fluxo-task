import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDependenciaDto } from './dto/create-dependencia.dto';

@Injectable()
export class DependenciasService {
  constructor(private prisma: PrismaService) {}

  async create(tarefaId: number, dto: CreateDependenciaDto) {
    if (tarefaId === dto.dependeDeId) throw new BadRequestException('Uma tarefa não pode depender de si mesma');

    const [tarefa, dependeDe] = await Promise.all([
      this.prisma.tarefa.findUnique({ where: { id: tarefaId } }),
      this.prisma.tarefa.findUnique({ where: { id: dto.dependeDeId } }),
    ]);
    if (!tarefa) throw new NotFoundException('Tarefa não encontrada');
    if (!dependeDe) throw new NotFoundException('Tarefa dependente não encontrada');

    return this.prisma.dependencia.create({ data: { tarefaId, dependeDeId: dto.dependeDeId } });
  }

  async findAll(tarefaId: number) {
    return this.prisma.dependencia.findMany({
      where: { tarefaId },
      include: { dependeDe: { select: { id: true, titulo: true, status: true } } },
    });
  }

  async remove(id: number) {
    const dep = await this.prisma.dependencia.findUnique({ where: { id } });
    if (!dep) throw new NotFoundException('Dependência não encontrada');
    return this.prisma.dependencia.delete({ where: { id } });
  }
}
