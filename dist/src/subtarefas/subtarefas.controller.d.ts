import { SubtarefasService } from './subtarefas.service';
import { CreateSubtarefaDto } from './dto/create-subtarefa.dto';
export declare class SubtarefasController {
    private subtarefasService;
    constructor(subtarefasService: SubtarefasService);
    create(tarefaId: number, dto: CreateSubtarefaDto): Promise<{
        id: number;
        tarefaFilhaId: number;
        tarefaPaiId: number;
    }>;
    findAll(tarefaId: number): Promise<({
        tarefaFilha: {
            id: number;
            status: import(".prisma/client").$Enums.StatusTarefa;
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
