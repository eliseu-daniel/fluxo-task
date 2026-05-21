import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Multer } from 'multer';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class AnexosService {
  constructor(private prisma: PrismaService) {}

  async create(tarefaId: number, file: Express.Multer.File) {
    const tarefa = await this.prisma.tarefa.findUnique({ where: { id: tarefaId } });
    if (!tarefa) throw new NotFoundException('Tarefa não encontrada');

    return this.prisma.anexo.create({
      data: {
        tarefaId,
        nome: file.originalname,
        caminho: file.path,
        tipo: file.mimetype,
        tamanho: file.size,
      },
    });
  }

  async findAll(tarefaId: number) {
    return this.prisma.anexo.findMany({ where: { tarefaId }, orderBy: { createdAt: 'desc' } });
  }

  async remove(id: number) {
    const anexo = await this.prisma.anexo.findUnique({ where: { id } });
    if (!anexo) throw new NotFoundException('Anexo não encontrado');

    try {
      fs.unlinkSync(anexo.caminho);
    } catch {}

    return this.prisma.anexo.delete({ where: { id } });
  }
}
