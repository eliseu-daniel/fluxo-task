import { DependenciasService } from './dependencias.service';
import { CreateDependenciaDto } from './dto/create-dependencia.dto';
export declare class DependenciasController {
    private dependenciasService;
    constructor(dependenciasService: DependenciasService);
    create(tarefaId: number, dto: CreateDependenciaDto): Promise<{
        id: number;
        tarefaId: number;
        dependeDeId: number;
    }>;
    findAll(tarefaId: number): Promise<({
        dependeDe: {
            id: number;
            status: import(".prisma/client").$Enums.StatusTarefa;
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
