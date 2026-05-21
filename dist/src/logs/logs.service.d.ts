import { PrismaService } from '../prisma/prisma.service';
export declare class LogsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(page?: number, limit?: number): Promise<{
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
    registrar(params: {
        usuarioId?: number;
        acao: string;
        entidade: string;
        entidadeId?: number;
        descricao?: string;
        dadosAntes?: any;
        dadosDepois?: any;
        ip?: string;
        userAgent?: string;
    }): Promise<{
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
    }>;
}
