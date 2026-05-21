"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const setores_module_1 = require("./setores/setores.module");
const etiquetas_module_1 = require("./etiquetas/etiquetas.module");
const tarefas_module_1 = require("./tarefas/tarefas.module");
const checklists_module_1 = require("./checklists/checklists.module");
const comentarios_module_1 = require("./comentarios/comentarios.module");
const anexos_module_1 = require("./anexos/anexos.module");
const dependencias_module_1 = require("./dependencias/dependencias.module");
const subtarefas_module_1 = require("./subtarefas/subtarefas.module");
const notificacoes_module_1 = require("./notificacoes/notificacoes.module");
const horas_module_1 = require("./horas/horas.module");
const templates_module_1 = require("./templates/templates.module");
const dashboard_module_1 = require("./dashboard/dashboard.module");
const logs_module_1 = require("./logs/logs.module");
const historico_module_1 = require("./historico/historico.module");
const core_1 = require("@nestjs/core");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            setores_module_1.SetoresModule,
            etiquetas_module_1.EtiquetasModule,
            tarefas_module_1.TarefasModule,
            checklists_module_1.ChecklistsModule,
            comentarios_module_1.ComentariosModule,
            anexos_module_1.AnexosModule,
            dependencias_module_1.DependenciasModule,
            subtarefas_module_1.SubtarefasModule,
            notificacoes_module_1.NotificacoesModule,
            horas_module_1.HorasModule,
            templates_module_1.TemplatesModule,
            dashboard_module_1.DashboardModule,
            logs_module_1.LogsModule,
            historico_module_1.HistoricoModule,
        ],
        providers: [
            {
                provide: core_1.APP_FILTER,
                useClass: http_exception_filter_1.HttpExceptionFilter,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map