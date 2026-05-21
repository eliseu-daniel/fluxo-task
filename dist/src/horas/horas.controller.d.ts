import { HorasService } from './horas.service';
import { CreateHoraDto } from './dto/create-hora.dto';
export declare class HorasController {
    private horasService;
    constructor(horasService: HorasService);
    create(tarefaId: number, dto: CreateHoraDto, user: any): Promise<{
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number;
        inicio: Date;
        pausa: Date | null;
        termino: Date | null;
    }>;
    findAll(tarefaId: number): Promise<({
        usuario: {
            nome: string;
            id: number;
        };
    } & {
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number;
        inicio: Date;
        pausa: Date | null;
        termino: Date | null;
    })[]>;
    findByUser(user: any): Promise<({
        tarefa: {
            id: number;
            titulo: string;
        };
    } & {
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number;
        inicio: Date;
        pausa: Date | null;
        termino: Date | null;
    })[]>;
    update(id: number, dto: Partial<CreateHoraDto>): Promise<{
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number;
        inicio: Date;
        pausa: Date | null;
        termino: Date | null;
    }>;
}
