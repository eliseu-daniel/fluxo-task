import { PrismaService } from '../prisma/prisma.service';
import { CreateChecklistDto, UpdateChecklistDto } from './dto/create-checklist.dto';
export declare class ChecklistsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tarefaId: number, dto: CreateChecklistDto): Promise<{
        descricao: string;
        id: number;
        posicao: number;
        tarefaId: number;
        concluido: boolean;
    }>;
    findAll(tarefaId: number): Promise<{
        descricao: string;
        id: number;
        posicao: number;
        tarefaId: number;
        concluido: boolean;
    }[]>;
    update(id: number, dto: UpdateChecklistDto): Promise<{
        descricao: string;
        id: number;
        posicao: number;
        tarefaId: number;
        concluido: boolean;
    }>;
    remove(id: number): Promise<{
        descricao: string;
        id: number;
        posicao: number;
        tarefaId: number;
        concluido: boolean;
    }>;
}
