import { PrismaService } from '../prisma/prisma.service';
export declare class HistoricoService {
    private prisma;
    constructor(prisma: PrismaService);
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
