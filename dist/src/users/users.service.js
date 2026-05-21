"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = require("bcrypt");
let UsersService = class UsersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const existente = await this.prisma.usuario.findUnique({ where: { email: dto.email } });
        if (existente)
            throw new common_1.ConflictException('Email já cadastrado');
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
    async findOne(id) {
        const usuario = await this.prisma.usuario.findUnique({
            where: { id },
            select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true, createdAt: true },
        });
        if (!usuario)
            throw new common_1.NotFoundException('Usuário não encontrado');
        return usuario;
    }
    async update(id, dto) {
        await this.findOne(id);
        if (dto.senha)
            dto.senha = await bcrypt.hash(dto.senha, 10);
        if (dto.email) {
            const existente = await this.prisma.usuario.findUnique({ where: { email: dto.email } });
            if (existente && existente.id !== id)
                throw new common_1.ConflictException('Email já cadastrado');
        }
        return this.prisma.usuario.update({
            where: { id },
            data: dto,
            select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true, createdAt: true },
        });
    }
    async updateProfile(id, dados) {
        const usuario = await this.findOne(id);
        const data = {};
        if (dados.nome)
            data.nome = dados.nome;
        if (dados.cargo)
            data.cargo = dados.cargo;
        if (dados.senha)
            data.senha = await bcrypt.hash(dados.senha, 10);
        return this.prisma.usuario.update({
            where: { id },
            data,
            select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true },
        });
    }
    async desativar(id) {
        await this.findOne(id);
        return this.prisma.usuario.update({
            where: { id },
            data: { status: 'inativo' },
            select: { id: true, nome: true, email: true, status: true },
        });
    }
    async ativar(id) {
        await this.findOne(id);
        return this.prisma.usuario.update({
            where: { id },
            data: { status: 'ativo' },
            select: { id: true, nome: true, email: true, status: true },
        });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map