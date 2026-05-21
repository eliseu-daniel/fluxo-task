import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChecklistDto, UpdateChecklistDto } from './dto/create-checklist.dto';

@Injectable()
export class ChecklistsService {
  constructor(private prisma: PrismaService) {}

  async create(tarefaId: number, dto: CreateChecklistDto) {
    const tarefa = await this.prisma.tarefa.findUnique({ where: { id: tarefaId } });
    if (!tarefa) throw new NotFoundException('Tarefa não encontrada');
    return this.prisma.checklist.create({ data: { ...dto, tarefaId } });
  }

  async findAll(tarefaId: number) {
    return this.prisma.checklist.findMany({ where: { tarefaId }, orderBy: { posicao: 'asc' } });
  }

  async update(id: number, dto: UpdateChecklistDto) {
    const item = await this.prisma.checklist.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Item não encontrado');
    return this.prisma.checklist.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    const item = await this.prisma.checklist.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Item não encontrado');
    return this.prisma.checklist.delete({ where: { id } });
  }
}
