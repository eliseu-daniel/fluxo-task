"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubtarefasModule = void 0;
const common_1 = require("@nestjs/common");
const subtarefas_service_1 = require("./subtarefas.service");
const subtarefas_controller_1 = require("./subtarefas.controller");
let SubtarefasModule = class SubtarefasModule {
};
exports.SubtarefasModule = SubtarefasModule;
exports.SubtarefasModule = SubtarefasModule = __decorate([
    (0, common_1.Module)({
        controllers: [subtarefas_controller_1.SubtarefasController],
        providers: [subtarefas_service_1.SubtarefasService],
    })
], SubtarefasModule);
//# sourceMappingURL=subtarefas.module.js.map