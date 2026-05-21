import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTemplateDto, UpdateTemplateDto } from './dto/create-template.dto';

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTemplateDto, usuarioId: number) {
    const existente = await this.prisma.template.findUnique({ where: { nome: dto.nome } });
    if (existente) throw new ConflictException('Template já existe');
    return this.prisma.template.create({ data: { ...dto, criadorId: usuarioId } });
  }

  findAll() {
    return this.prisma.template.findMany({ orderBy: { nome: 'asc' } });
  }

  async findOne(id: number) {
    const template = await this.prisma.template.findUnique({ where: { id } });
    if (!template) throw new NotFoundException('Template não encontrado');
    return template;
  }

  async update(id: number, dto: UpdateTemplateDto) {
    await this.findOne(id);
    return this.prisma.template.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.template.delete({ where: { id } });
  }
}
