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
exports.DependenciasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let DependenciasService = class DependenciasService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tarefaId, dto) {
        if (tarefaId === dto.dependeDeId)
            throw new common_1.BadRequestException('Uma tarefa não pode depender de si mesma');
        const [tarefa, dependeDe] = await Promise.all([
            this.prisma.tarefa.findUnique({ where: { id: tarefaId } }),
            this.prisma.tarefa.findUnique({ where: { id: dto.dependeDeId } }),
        ]);
        if (!tarefa)
            throw new common_1.NotFoundException('Tarefa não encontrada');
        if (!dependeDe)
            throw new common_1.NotFoundException('Tarefa dependente não encontrada');
        return this.prisma.dependencia.create({ data: { tarefaId, dependeDeId: dto.dependeDeId } });
    }
    async findAll(tarefaId) {
        return this.prisma.dependencia.findMany({
            where: { tarefaId },
            include: { dependeDe: { select: { id: true, titulo: true, status: true } } },
        });
    }
    async remove(id) {
        const dep = await this.prisma.dependencia.findUnique({ where: { id } });
        if (!dep)
            throw new common_1.NotFoundException('Dependência não encontrada');
        return this.prisma.dependencia.delete({ where: { id } });
    }
};
exports.DependenciasService = DependenciasService;
exports.DependenciasService = DependenciasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DependenciasService);
//# sourceMappingURL=dependencias.service.js.map