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
exports.EtiquetasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EtiquetasService = class EtiquetasService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const existente = await this.prisma.etiqueta.findUnique({ where: { nome: dto.nome } });
        if (existente)
            throw new common_1.ConflictException('Etiqueta já existe');
        return this.prisma.etiqueta.create({ data: dto });
    }
    findAll() {
        return this.prisma.etiqueta.findMany({ orderBy: { nome: 'asc' } });
    }
    async findOne(id) {
        const etiqueta = await this.prisma.etiqueta.findUnique({ where: { id } });
        if (!etiqueta)
            throw new common_1.NotFoundException('Etiqueta não encontrada');
        return etiqueta;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.etiqueta.update({ where: { id }, data: dto });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.etiqueta.delete({ where: { id } });
    }
};
exports.EtiquetasService = EtiquetasService;
exports.EtiquetasService = EtiquetasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EtiquetasService);
//# sourceMappingURL=etiquetas.service.js.map