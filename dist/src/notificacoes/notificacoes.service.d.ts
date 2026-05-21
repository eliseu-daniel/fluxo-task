import { PrismaService } from '../prisma/prisma.service';
export declare class NotificacoesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(usuarioId: number): Promise<({
        tarefa: {
            id: number;
            titulo: string;
        } | null;
    } & {
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number | null;
        usuarioId: number;
        mensagem: string;
        lida: boolean;
    })[]>;
    marcarLida(id: number, usuarioId: number): Promise<{
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number | null;
        usuarioId: number;
        mensagem: string;
        lida: boolean;
    }>;
    marcarTodasLidas(usuarioId: number): Promise<{
        message: string;
    }>;
    contarNaoLidas(usuarioId: number): Promise<{
        total: number;
    }>;
    criar(usuarioId: number, tarefaId: number | null, mensagem: string, tipo?: string): Promise<{
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number | null;
        usuarioId: number;
        mensagem: string;
        lida: boolean;
    }>;
}
