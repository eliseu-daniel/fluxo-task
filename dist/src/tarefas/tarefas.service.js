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
exports.TarefasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TarefasService = class TarefasService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto, usuarioId) {
        const { etiquetasIds, ...data } = dto;
        return this.prisma.tarefa.create({
            data: {
                ...data,
                prazo: dto.prazo ? new Date(dto.prazo) : undefined,
                criadorId: usuarioId,
                etiquetas: etiquetasIds?.length
                    ? { create: etiquetasIds.map((id) => ({ etiquetaId: id })) }
                    : undefined,
            },
            include: { etiquetas: { include: { etiqueta: true } }, criador: { select: { id: true, nome: true } } },
        });
    }
    async findAll(filters) {
        const where = {};
        if (filters?.status)
            where.status = filters.status;
        if (filters?.setorId)
            where.setorId = filters.setorId;
        if (filters?.responsavelId)
            where.responsavelId = filters.responsavelId;
        if (filters?.prioridade)
            where.prioridade = filters.prioridade;
        return this.prisma.tarefa.findMany({
            where,
            include: {
                criador: { select: { id: true, nome: true } },
                responsavel: { select: { id: true, nome: true } },
                setor: { select: { id: true, nome: true } },
                etiquetas: { include: { etiqueta: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const tarefa = await this.prisma.tarefa.findUnique({
            where: { id },
            include: {
                criador: { select: { id: true, nome: true } },
                responsavel: { select: { id: true, nome: true } },
                setor: { select: { id: true, nome: true } },
                etiquetas: { include: { etiqueta: true } },
                checklists: { orderBy: { posicao: 'asc' } },
                comentarios: {
                    include: { usuario: { select: { id: true, nome: true } }, mencoes: { include: { usuario: { select: { id: true, nome: true } } } } },
                    orderBy: { createdAt: 'asc' },
                },
                anexos: true,
                dependencias: { include: { dependeDe: { select: { id: true, titulo: true, status: true } } } },
                dependeDe: { include: { tarefa: { select: { id: true, titulo: true, status: true } } } },
                historico: { include: { usuario: { select: { id: true, nome: true } } }, orderBy: { createdAt: 'desc' } },
            },
        });
        if (!tarefa)
            throw new common_1.NotFoundException('Tarefa não encontrada');
        return tarefa;
    }
    async update(id, dto) {
        await this.findOne(id);
        const { etiquetasIds, ...data } = dto;
        if (etiquetasIds !== undefined) {
            await this.prisma.tarefaEtiqueta.deleteMany({ where: { tarefaId: id } });
            if (etiquetasIds.length > 0) {
                await this.prisma.tarefaEtiqueta.createMany({
                    data: etiquetasIds.map((etiquetaId) => ({ tarefaId: id, etiquetaId })),
                });
            }
        }
        return this.prisma.tarefa.update({
            where: { id },
            data: {
                ...data,
                prazo: dto.prazo ? new Date(dto.prazo) : undefined,
            },
            include: {
                criador: { select: { id: true, nome: true } },
                responsavel: { select: { id: true, nome: true } },
                setor: { select: { id: true, nome: true } },
                etiquetas: { include: { etiqueta: true } },
            },
        });
    }
    async remover(id) {
        await this.findOne(id);
        return this.prisma.tarefa.delete({ where: { id } });
    }
    async assumir(id, usuarioId) {
        const tarefa = await this.findOne(id);
        if (tarefa.responsavelId)
            throw new common_1.BadRequestException('Tarefa já possui responsável');
        return this.prisma.tarefa.update({
            where: { id },
            data: { responsavelId: usuarioId, status: 'em_andamento' },
            include: { responsavel: { select: { id: true, nome: true } } },
        });
    }
    async liberar(id) {
        await this.findOne(id);
        return this.prisma.tarefa.update({
            where: { id },
            data: { responsavelId: null, status: 'disponiveis' },
        });
    }
    async atualizarStatus(id, status) {
        await this.findOne(id);
        if (status === 'bloqueadas') {
            const dependencias = await this.prisma.dependencia.findMany({ where: { tarefaId: id } });
            if (dependencias.length > 0) {
                const pendentes = await this.prisma.tarefa.count({
                    where: { id: { in: dependencias.map((d) => d.dependeDeId) }, status: { not: 'concluidas' } },
                });
                if (pendentes > 0)
                    throw new common_1.BadRequestException('Existem dependências pendentes');
            }
        }
        return this.prisma.tarefa.update({
            where: { id },
            data: { status },
            include: { responsavel: { select: { id: true, nome: true } } },
        });
    }
    async atualizarProgresso(id, percentual) {
        await this.findOne(id);
        const data = { percentual };
        if (percentual === 100)
            data.status = 'concluidas';
        return this.prisma.tarefa.update({ where: { id }, data });
    }
    async buscar(query) {
        return this.prisma.tarefa.findMany({
            where: {
                OR: [
                    { titulo: { contains: query, mode: 'insensitive' } },
                    { descricao: { contains: query, mode: 'insensitive' } },
                ],
            },
            include: {
                criador: { select: { id: true, nome: true } },
                responsavel: { select: { id: true, nome: true } },
                setor: { select: { id: true, nome: true } },
                etiquetas: { include: { etiqueta: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
};
exports.TarefasService = TarefasService;
exports.TarefasService = TarefasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TarefasService);
//# sourceMappingURL=tarefas.service.js.map