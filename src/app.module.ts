import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SetoresModule } from './setores/setores.module';
import { EtiquetasModule } from './etiquetas/etiquetas.module';
import { TarefasModule } from './tarefas/tarefas.module';
import { ChecklistsModule } from './checklists/checklists.module';
import { ComentariosModule } from './comentarios/comentarios.module';
import { AnexosModule } from './anexos/anexos.module';
import { DependenciasModule } from './dependencias/dependencias.module';
import { SubtarefasModule } from './subtarefas/subtarefas.module';
import { NotificacoesModule } from './notificacoes/notificacoes.module';
import { HorasModule } from './horas/horas.module';
import { TemplatesModule } from './templates/templates.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { LogsModule } from './logs/logs.module';
import { HistoricoModule } from './historico/historico.module';
import { APP_FILTER } from '@nestjs/core';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    SetoresModule,
    EtiquetasModule,
    TarefasModule,
    ChecklistsModule,
    ComentariosModule,
    AnexosModule,
    DependenciasModule,
    SubtarefasModule,
    NotificacoesModule,
    HorasModule,
    TemplatesModule,
    DashboardModule,
    LogsModule,
    HistoricoModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
