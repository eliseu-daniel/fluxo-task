import { PrismaService } from '../prisma/prisma.service';
export declare class AnexosService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tarefaId: number, file: Express.Multer.File): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number;
        caminho: string;
        tamanho: bigint | null;
    }>;
    findAll(tarefaId: number): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number;
        caminho: string;
        tamanho: bigint | null;
    }[]>;
    remove(id: number): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        tipo: string | null;
        tarefaId: number;
        caminho: string;
        tamanho: bigint | null;
    }>;
}
