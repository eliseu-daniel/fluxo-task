import { PrismaService } from '../prisma/prisma.service';
import { CreateComentarioDto } from './dto/create-comentario.dto';
export declare class ComentariosService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tarefaId: number, dto: CreateComentarioDto, usuarioId: number): Promise<{
        usuario: {
            nome: string;
            id: number;
        };
        mencoes: ({
            usuario: {
                nome: string;
                id: number;
            };
        } & {
            id: number;
            usuarioId: number;
            comentarioId: number;
        })[];
    } & {
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number;
        mensagem: string;
    }>;
    findAll(tarefaId: number): Promise<({
        usuario: {
            nome: string;
            id: number;
        };
        mencoes: ({
            usuario: {
                nome: string;
                id: number;
            };
        } & {
            id: number;
            usuarioId: number;
            comentarioId: number;
        })[];
    } & {
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number;
        mensagem: string;
    })[]>;
    remove(id: number): Promise<{
        createdAt: Date;
        id: number;
        tarefaId: number;
        usuarioId: number;
        mensagem: string;
    }>;
}
