import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateComentarioDto } from './dto/create-comentario.dto';

@Injectable()
export class ComentariosService {
  constructor(private prisma: PrismaService) {}

  async create(tarefaId: number, dto: CreateComentarioDto, usuarioId: number) {
    const tarefa = await this.prisma.tarefa.findUnique({ where: { id: tarefaId } });
    if (!tarefa) throw new NotFoundException('Tarefa não encontrada');

    const comentario = await this.prisma.comentario.create({
      data: {
        tarefaId,
        usuarioId,
        mensagem: dto.mensagem,
        mencoes: dto.mencoesIds?.length
          ? { create: dto.mencoesIds.map((id) => ({ usuarioId: id })) }
          : undefined,
      },
      include: { usuario: { select: { id: true, nome: true } }, mencoes: { include: { usuario: { select: { id: true, nome: true } } } } },
    });

    return comentario;
  }

  async findAll(tarefaId: number) {
    return this.prisma.comentario.findMany({
      where: { tarefaId },
      include: { usuario: { select: { id: true, nome: true } }, mencoes: { include: { usuario: { select: { id: true, nome: true } } } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async remove(id: number) {
    const comentario = await this.prisma.comentario.findUnique({ where: { id } });
    if (!comentario) throw new NotFoundException('Comentário não encontrado');
    return this.prisma.comentario.delete({ where: { id } });
  }
}
