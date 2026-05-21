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
exports.ChecklistsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ChecklistsService = class ChecklistsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tarefaId, dto) {
        const tarefa = await this.prisma.tarefa.findUnique({ where: { id: tarefaId } });
        if (!tarefa)
            throw new common_1.NotFoundException('Tarefa não encontrada');
        return this.prisma.checklist.create({ data: { ...dto, tarefaId } });
    }
    async findAll(tarefaId) {
        return this.prisma.checklist.findMany({ where: { tarefaId }, orderBy: { posicao: 'asc' } });
    }
    async update(id, dto) {
        const item = await this.prisma.checklist.findUnique({ where: { id } });
        if (!item)
            throw new common_1.NotFoundException('Item não encontrado');
        return this.prisma.checklist.update({ where: { id }, data: dto });
    }
    async remove(id) {
        const item = await this.prisma.checklist.findUnique({ where: { id } });
        if (!item)
            throw new common_1.NotFoundException('Item não encontrado');
        return this.prisma.checklist.delete({ where: { id } });
    }
};
exports.ChecklistsService = ChecklistsService;
exports.ChecklistsService = ChecklistsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ChecklistsService);
//# sourceMappingURL=checklists.service.js.map