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
exports.SubtarefasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SubtarefasService = class SubtarefasService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tarefaPaiId, dto) {
        if (tarefaPaiId === dto.tarefaFilhaId)
            throw new common_1.BadRequestException('Uma tarefa não pode ser subtarefa de si mesma');
        const [pai, filha] = await Promise.all([
            this.prisma.tarefa.findUnique({ where: { id: tarefaPaiId } }),
            this.prisma.tarefa.findUnique({ where: { id: dto.tarefaFilhaId } }),
        ]);
        if (!pai)
            throw new common_1.NotFoundException('Tarefa pai não encontrada');
        if (!filha)
            throw new common_1.NotFoundException('Tarefa filha não encontrada');
        return this.prisma.subtarefa.create({ data: { tarefaPaiId, tarefaFilhaId: dto.tarefaFilhaId } });
    }
    async findAll(tarefaPaiId) {
        return this.prisma.subtarefa.findMany({
            where: { tarefaPaiId },
            include: { tarefaFilha: { select: { id: true, titulo: true, status: true } } },
        });
    }
    async remove(id) {
        const sub = await this.prisma.subtarefa.findUnique({ where: { id } });
        if (!sub)
            throw new common_1.NotFoundException('Subtarefa não encontrada');
        return this.prisma.subtarefa.delete({ where: { id } });
    }
};
exports.SubtarefasService = SubtarefasService;
exports.SubtarefasService = SubtarefasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SubtarefasService);
//# sourceMappingURL=subtarefas.service.js.map