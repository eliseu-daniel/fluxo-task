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
exports.HorasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let HorasService = class HorasService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tarefaId, dto, usuarioId) {
        const tarefa = await this.prisma.tarefa.findUnique({ where: { id: tarefaId } });
        if (!tarefa)
            throw new common_1.NotFoundException('Tarefa não encontrada');
        return this.prisma.horaTrabalhada.create({
            data: {
                tarefaId,
                usuarioId,
                inicio: new Date(dto.inicio),
                pausa: dto.pausa ? new Date(dto.pausa) : null,
                termino: dto.termino ? new Date(dto.termino) : null,
            },
        });
    }
    async findAll(tarefaId) {
        return this.prisma.horaTrabalhada.findMany({
            where: { tarefaId },
            include: { usuario: { select: { id: true, nome: true } } },
            orderBy: { inicio: 'desc' },
        });
    }
    async findByUser(usuarioId) {
        return this.prisma.horaTrabalhada.findMany({
            where: { usuarioId },
            include: { tarefa: { select: { id: true, titulo: true } } },
            orderBy: { inicio: 'desc' },
        });
    }
    async update(id, dto) {
        const hora = await this.prisma.horaTrabalhada.findUnique({ where: { id } });
        if (!hora)
            throw new common_1.NotFoundException('Registro não encontrado');
        return this.prisma.horaTrabalhada.update({
            where: { id },
            data: {
                ...(dto.inicio && { inicio: new Date(dto.inicio) }),
                ...(dto.pausa && { pausa: new Date(dto.pausa) }),
                ...(dto.termino && { termino: new Date(dto.termino) }),
            },
        });
    }
};
exports.HorasService = HorasService;
exports.HorasService = HorasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HorasService);
//# sourceMappingURL=horas.service.js.map