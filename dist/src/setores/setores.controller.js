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
exports.SetoresController = void 0;
const common_1 = require("@nestjs/common");
const setores_service_1 = require("./setores.service");
const create_setor_dto_1 = require("./dto/create-setor.dto");
const update_setor_dto_1 = require("./dto/update-setor.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
let SetoresController = class SetoresController {
    constructor(setoresService) {
        this.setoresService = setoresService;
    }
    create(dto) {
        return this.setoresService.create(dto);
    }
    findAll() {
        return this.setoresService.findAll();
    }
    findOne(id) {
        return this.setoresService.findOne(id);
    }
    update(id, dto) {
        return this.setoresService.update(id, dto);
    }
    remove(id) {
        return this.setoresService.remove(id);
    }
};
exports.SetoresController = SetoresController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)('gestor'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_setor_dto_1.CreateSetorDto]),
    __metadata("design:returntype", void 0)
], SetoresController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SetoresController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SetoresController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('gestor'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_setor_dto_1.UpdateSetorDto]),
    __metadata("design:returntype", void 0)
], SetoresController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('gestor'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SetoresController.prototype, "remove", null);
exports.SetoresController = SetoresController = __decorate([
    (0, common_1.Controller)('setores'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [setores_service_1.SetoresService])
], SetoresController);
//# sourceMappingURL=setores.controller.js.map