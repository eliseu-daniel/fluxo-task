import { NotificacoesService } from './notificacoes.service';
export declare class NotificacoesController {
    private notificacoesService;
    constructor(notificacoesService: NotificacoesService);
    findAll(user: any): Promise<({
        tarefa: {
            id: number;
            titulo: string;
        } | null;
    } & {
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number | null;
        mensagem: string;
        usuarioId: number;
        lida: boolean;
    })[]>;
    contarNaoLidas(user: any): Promise<{
        total: number;
    }>;
    marcarLida(id: number, user: any): Promise<{
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number | null;
        mensagem: string;
        usuarioId: number;
        lida: boolean;
    }>;
    marcarTodasLidas(user: any): Promise<{
        message: string;
    }>;
}
