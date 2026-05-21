import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private dashboardService;
    constructor(dashboardService: DashboardService);
    gestor(): Promise<{
        tarefasAbertas: number;
        tarefasConcluidas: number;
        tarefasAtrasadas: number;
        vencendoHoje: number;
        produtividadeFuncionarios: {
            nome: string;
            id: number;
            _count: {
                tarefasResponsavel: number;
            };
        }[];
    }>;
    funcionario(user: any): Promise<{
        minhasTarefas: number;
        tarefasDisponiveis: number;
        vencendoHoje: number;
        concluidas: number;
    }>;
}
