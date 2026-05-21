import { LogsService } from './logs.service';
export declare class LogsController {
    private logsService;
    constructor(logsService: LogsService);
    findAll(page?: string, limit?: string): Promise<{
        data: ({
            usuario: {
                nome: string;
                id: number;
                email: string;
            } | null;
        } & {
            descricao: string | null;
            createdAt: Date;
            id: number;
            usuarioId: number | null;
            acao: string;
            entidade: string;
            entidadeId: number | null;
            dadosAntes: import("@prisma/client/runtime/library").JsonValue | null;
            dadosDepois: import("@prisma/client/runtime/library").JsonValue | null;
            ip: string | null;
            userAgent: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
}
