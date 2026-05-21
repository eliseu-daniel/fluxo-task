import { PrismaService } from '../prisma/prisma.service';
export declare class DashboardService {
    private prisma;
    constructor(prisma: PrismaService);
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
    funcionario(usuarioId: number): Promise<{
        minhasTarefas: number;
        tarefasDisponiveis: number;
        vencendoHoje: number;
        concluidas: number;
    }>;
}
