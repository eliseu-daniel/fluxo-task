import { PrismaService } from '../prisma/prisma.service';
import { CreateSubtarefaDto } from './dto/create-subtarefa.dto';
export declare class SubtarefasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tarefaPaiId: number, dto: CreateSubtarefaDto): Promise<{
        id: number;
        tarefaFilhaId: number;
        tarefaPaiId: number;
    }>;
    findAll(tarefaPaiId: number): Promise<({
        tarefaFilha: {
            id: number;
            status: import("@prisma/client").$Enums.StatusTarefa;
            titulo: string;
        };
    } & {
        id: number;
        tarefaFilhaId: number;
        tarefaPaiId: number;
    })[]>;
    remove(id: number): Promise<{
        id: number;
        tarefaFilhaId: number;
        tarefaPaiId: number;
    }>;
}
