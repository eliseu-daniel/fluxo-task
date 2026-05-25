import { PrismaService } from '../prisma/prisma.service';
import { CreateDependenciaDto } from './dto/create-dependencia.dto';
export declare class DependenciasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tarefaId: number, dto: CreateDependenciaDto): Promise<{
        id: number;
        tarefaId: number;
        dependeDeId: number;
    }>;
    findAll(tarefaId: number): Promise<({
        dependeDe: {
            id: number;
            status: import("@prisma/client").$Enums.StatusTarefa;
            titulo: string;
        };
    } & {
        id: number;
        tarefaId: number;
        dependeDeId: number;
    })[]>;
    remove(id: number): Promise<{
        id: number;
        tarefaId: number;
        dependeDeId: number;
    }>;
}
