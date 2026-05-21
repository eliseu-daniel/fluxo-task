import { PrismaService } from '../prisma/prisma.service';
import { CreateHoraDto } from './dto/create-hora.dto';
export declare class HorasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tarefaId: number, dto: CreateHoraDto, usuarioId: number): Promise<{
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
    findByUser(usuarioId: number): Promise<({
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
