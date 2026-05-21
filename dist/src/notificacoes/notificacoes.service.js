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
exports.NotificacoesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let NotificacoesService = class NotificacoesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(usuarioId) {
        return this.prisma.notificacao.findMany({
            where: { usuarioId },
            include: { tarefa: { select: { id: true, titulo: true } } },
            orderBy: { createdAt: 'desc' },
        });
    }
    async marcarLida(id, usuarioId) {
        const notif = await this.prisma.notificacao.findFirst({ where: { id, usuarioId } });
        if (!notif)
            throw new common_1.NotFoundException('Notificação não encontrada');
        return this.prisma.notificacao.update({ where: { id }, data: { lida: true } });
    }
    async marcarTodasLidas(usuarioId) {
        await this.prisma.notificacao.updateMany({ where: { usuarioId, lida: false }, data: { lida: true } });
        return { message: 'Todas notificações marcadas como lidas' };
    }
    async contarNaoLidas(usuarioId) {
        const total = await this.prisma.notificacao.count({ where: { usuarioId, lida: false } });
        return { total };
    }
    async criar(usuarioId, tarefaId, mensagem, tipo) {
        return this.prisma.notificacao.create({ data: { usuarioId, tarefaId, mensagem, tipo } });
    }
};
exports.NotificacoesService = NotificacoesService;
exports.NotificacoesService = NotificacoesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NotificacoesService);
//# sourceMappingURL=notificacoes.service.js.map