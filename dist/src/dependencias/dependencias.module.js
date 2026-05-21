"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DependenciasModule = void 0;
const common_1 = require("@nestjs/common");
const dependencias_service_1 = require("./dependencias.service");
const dependencias_controller_1 = require("./dependencias.controller");
let DependenciasModule = class DependenciasModule {
};
exports.DependenciasModule = DependenciasModule;
exports.DependenciasModule = DependenciasModule = __decorate([
    (0, common_1.Module)({
        controllers: [dependencias_controller_1.DependenciasController],
        providers: [dependencias_service_1.DependenciasService],
    })
], DependenciasModule);
//# sourceMappingURL=dependencias.module.js.map