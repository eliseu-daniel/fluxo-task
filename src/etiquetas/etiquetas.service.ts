import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEtiquetaDto } from './dto/create-etiqueta.dto';
import { UpdateEtiquetaDto } from './dto/update-etiqueta.dto';

@Injectable()
export class EtiquetasService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateEtiquetaDto) {
    const existente = await this.prisma.etiqueta.findUnique({ where: { nome: dto.nome } });
    if (existente) throw new ConflictException('Etiqueta já existe');
    return this.prisma.etiqueta.create({ data: dto });
  }

  findAll() {
    return this.prisma.etiqueta.findMany({ orderBy: { nome: 'asc' } });
  }

  async findOne(id: number) {
    const etiqueta = await this.prisma.etiqueta.findUnique({ where: { id } });
    if (!etiqueta) throw new NotFoundException('Etiqueta não encontrada');
    return etiqueta;
  }

  async update(id: number, dto: UpdateEtiquetaDto) {
    await this.findOne(id);
    return this.prisma.etiqueta.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.etiqueta.delete({ where: { id } });
  }
}
