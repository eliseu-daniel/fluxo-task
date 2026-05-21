import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    const existente = await this.prisma.usuario.findUnique({ where: { email: dto.email } });
    if (existente) throw new ConflictException('Email já cadastrado');

    const senha = await bcrypt.hash(dto.senha, 10);
    return this.prisma.usuario.create({
      data: { ...dto, senha },
      select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true, createdAt: true },
    });
  }

  async findAll() {
    return this.prisma.usuario.findMany({
      select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true, createdAt: true },
      orderBy: { nome: 'asc' },
    });
  }

  async findAllFuncionarios() {
    return this.prisma.usuario.findMany({
      where: { tipo: 'funcionario' },
      select: { id: true, nome: true, email: true, cargo: true, setorId: true, status: true, createdAt: true },
      orderBy: { nome: 'asc' },
    });
  }

  async findOne(id: number) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
      select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true, createdAt: true },
    });
    if (!usuario) throw new NotFoundException('Usuário não encontrado');
    return usuario;
  }

  async update(id: number, dto: UpdateUserDto) {
    await this.findOne(id);
    if (dto.senha) dto.senha = await bcrypt.hash(dto.senha, 10);
    if (dto.email) {
      const existente = await this.prisma.usuario.findUnique({ where: { email: dto.email } });
      if (existente && existente.id !== id) throw new ConflictException('Email já cadastrado');
    }
    return this.prisma.usuario.update({
      where: { id },
      data: dto,
      select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true, createdAt: true },
    });
  }

  async updateProfile(id: number, dados: { nome?: string; cargo?: string; senha?: string }) {
    const usuario = await this.findOne(id);
    const data: any = {};
    if (dados.nome) data.nome = dados.nome;
    if (dados.cargo) data.cargo = dados.cargo;
    if (dados.senha) data.senha = await bcrypt.hash(dados.senha, 10);
    return this.prisma.usuario.update({
      where: { id },
      data,
      select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true },
    });
  }

  async desativar(id: number) {
    await this.findOne(id);
    return this.prisma.usuario.update({
      where: { id },
      data: { status: 'inativo' },
      select: { id: true, nome: true, email: true, status: true },
    });
  }

  async ativar(id: number) {
    await this.findOne(id);
    return this.prisma.usuario.update({
      where: { id },
      data: { status: 'ativo' },
      select: { id: true, nome: true, email: true, status: true },
    });
  }
}
