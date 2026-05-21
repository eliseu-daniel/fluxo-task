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
exports.HorasController = void 0;
const common_1 = require("@nestjs/common");
const horas_service_1 = require("./horas.service");
const create_hora_dto_1 = require("./dto/create-hora.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
let HorasController = class HorasController {
    constructor(horasService) {
        this.horasService = horasService;
    }
    create(tarefaId, dto, user) {
        return this.horasService.create(tarefaId, dto, user.id);
    }
    findAll(tarefaId) {
        return this.horasService.findAll(tarefaId);
    }
    findByUser(user) {
        return this.horasService.findByUser(user.id);
    }
    update(id, dto) {
        return this.horasService.update(id, dto);
    }
};
exports.HorasController = HorasController;
__decorate([
    (0, common_1.Post)('tarefas/:tarefaId/horas'),
    __param(0, (0, common_1.Param)('tarefaId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_hora_dto_1.CreateHoraDto, Object]),
    __metadata("design:returntype", void 0)
], HorasController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('tarefas/:tarefaId/horas'),
    __param(0, (0, common_1.Param)('tarefaId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], HorasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('minhas-horas'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], HorasController.prototype, "findByUser", null);
__decorate([
    (0, common_1.Patch)('horas/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], HorasController.prototype, "update", null);
exports.HorasController = HorasController = __decorate([
    (0, common_1.Controller)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [horas_service_1.HorasService])
], HorasController);
//# sourceMappingURL=horas.controller.js.map