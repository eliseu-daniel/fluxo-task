import { HistoricoService } from './historico.service';
export declare class HistoricoController {
    private historicoService;
    constructor(historicoService: HistoricoService);
    findAll(tarefaId: number): Promise<({
        usuario: {
            nome: string;
            id: number;
        } | null;
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number | null;
        acao: string;
    })[]>;
}
