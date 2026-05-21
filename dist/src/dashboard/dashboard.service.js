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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let DashboardService = class DashboardService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async gestor() {
        const [tarefasAbertas, tarefasConcluidas, tarefasAtrasadas, vencendoHoje] = await Promise.all([
            this.prisma.tarefa.count({ where: { status: { not: 'concluidas' } } }),
            this.prisma.tarefa.count({ where: { status: 'concluidas' } }),
            this.prisma.tarefa.count({ where: { prazo: { lt: new Date() }, status: { not: 'concluidas' } } }),
            this.prisma.tarefa.count({ where: { prazo: new Date(), status: { not: 'concluidas' } } }),
        ]);
        const produtividadeFuncionarios = await this.prisma.usuario.findMany({
            where: { tipo: 'funcionario', status: 'ativo' },
            select: {
                id: true,
                nome: true,
                _count: { select: { tarefasResponsavel: true } },
            },
        });
        return { tarefasAbertas, tarefasConcluidas, tarefasAtrasadas, vencendoHoje, produtividadeFuncionarios };
    }
    async funcionario(usuarioId) {
        const [minhasTarefas, tarefasDisponiveis, vencendoHoje, concluidas] = await Promise.all([
            this.prisma.tarefa.count({ where: { responsavelId: usuarioId, status: { not: 'concluidas' } } }),
            this.prisma.tarefa.count({ where: { responsavelId: null, status: { in: ['backlog', 'disponiveis'] } } }),
            this.prisma.tarefa.count({
                where: { responsavelId: usuarioId, prazo: new Date(), status: { not: 'concluidas' } },
            }),
            this.prisma.tarefa.count({ where: { responsavelId: usuarioId, status: 'concluidas' } }),
        ]);
        return { minhasTarefas, tarefasDisponiveis, vencendoHoje, concluidas };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map