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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubtarefasController = void 0;
const common_1 = require("@nestjs/common");
const subtarefas_service_1 = require("./subtarefas.service");
const create_subtarefa_dto_1 = require("./dto/create-subtarefa.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
let SubtarefasController = class SubtarefasController {
    constructor(subtarefasService) {
        this.subtarefasService = subtarefasService;
    }
    create(tarefaId, dto) {
        return this.subtarefasService.create(tarefaId, dto);
    }
    findAll(tarefaId) {
        return this.subtarefasService.findAll(tarefaId);
    }
    remove(id) {
        return this.subtarefasService.remove(id);
    }
};
exports.SubtarefasController = SubtarefasController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Param)('tarefaId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_subtarefa_dto_1.CreateSubtarefaDto]),
    __metadata("design:returntype", void 0)
], SubtarefasController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Param)('tarefaId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SubtarefasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SubtarefasController.prototype, "remove", null);
exports.SubtarefasController = SubtarefasController = __decorate([
    (0, common_1.Controller)('tarefas/:tarefaId/subtarefas'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [subtarefas_service_1.SubtarefasService])
], SubtarefasController);
//# sourceMappingURL=subtarefas.controller.js.map