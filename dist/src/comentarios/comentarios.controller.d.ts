import { ComentariosService } from './comentarios.service';
import { CreateComentarioDto } from './dto/create-comentario.dto';
export declare class ComentariosController {
    private comentariosService;
    constructor(comentariosService: ComentariosService);
    create(tarefaId: number, dto: CreateComentarioDto, user: any): Promise<{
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
