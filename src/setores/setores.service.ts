import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSetorDto } from './dto/create-setor.dto';
import { UpdateSetorDto } from './dto/update-setor.dto';

@Injectable()
export class SetoresService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateSetorDto) {
    const existente = await this.prisma.setor.findUnique({ where: { nome: dto.nome } });
    if (existente) throw new ConflictException('Setor já existe');
    return this.prisma.setor.create({ data: dto });
  }

  findAll() {
    return this.prisma.setor.findMany({ orderBy: { nome: 'asc' } });
  }

  async findOne(id: number) {
    const setor = await this.prisma.setor.findUnique({ where: { id } });
    if (!setor) throw new NotFoundException('Setor não encontrado');
    return setor;
  }

  async update(id: number, dto: UpdateSetorDto) {
    await this.findOne(id);
    return this.prisma.setor.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.setor.delete({ where: { id } });
  }
}
