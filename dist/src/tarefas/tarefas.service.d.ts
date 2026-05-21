import { PrismaService } from '../prisma/prisma.service';
import { StatusTarefa } from '@prisma/client';
import { CreateTarefaDto, UpdateTarefaDto } from './dto/create-tarefa.dto';
export declare class TarefasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateTarefaDto, usuarioId: number): Promise<{
        etiquetas: ({
            etiqueta: {
                nome: string;
                id: number;
                cor: string;
            };
        } & {
            etiquetaId: number;
            tarefaId: number;
        })[];
        criador: {
            nome: string;
            id: number;
        };
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    findAll(filters?: {
        status?: string;
        setorId?: number;
        responsavelId?: number;
        prioridade?: string;
    }): Promise<({
        setor: {
            nome: string;
            id: number;
        } | null;
        etiquetas: ({
            etiqueta: {
                nome: string;
                id: number;
                cor: string;
            };
        } & {
            etiquetaId: number;
            tarefaId: number;
        })[];
        criador: {
            nome: string;
            id: number;
        };
        responsavel: {
            nome: string;
            id: number;
        } | null;
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    })[]>;
    findOne(id: number): Promise<{
        setor: {
            nome: string;
            id: number;
        } | null;
        comentarios: ({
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
        })[];
        historico: ({
            usuario: {
                nome: string;
                id: number;
            } | null;
        } & {
            descricao: string | null;
            createdAt: Date;
            id: number;
            tarefaId: number;
            usuarioId: number | null;
            acao: string;
        })[];
        etiquetas: ({
            etiqueta: {
                nome: string;
                id: number;
                cor: string;
            };
        } & {
            etiquetaId: number;
            tarefaId: number;
        })[];
        criador: {
            nome: string;
            id: number;
        };
        responsavel: {
            nome: string;
            id: number;
        } | null;
        checklists: {
            descricao: string;
            id: number;
            posicao: number;
            tarefaId: number;
            concluido: boolean;
        }[];
        anexos: {
            nome: string;
            createdAt: Date;
            id: number;
            tipo: string | null;
            tarefaId: number;
            caminho: string;
            tamanho: bigint | null;
        }[];
        dependencias: ({
            dependeDe: {
                id: number;
                status: import(".prisma/client").$Enums.StatusTarefa;
                titulo: string;
            };
        } & {
            id: number;
            tarefaId: number;
            dependeDeId: number;
        })[];
        dependeDe: ({
            tarefa: {
                id: number;
                status: import(".prisma/client").$Enums.StatusTarefa;
                titulo: string;
            };
        } & {
            id: number;
            tarefaId: number;
            dependeDeId: number;
        })[];
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    update(id: number, dto: UpdateTarefaDto): Promise<{
        setor: {
            nome: string;
            id: number;
        } | null;
        etiquetas: ({
            etiqueta: {
                nome: string;
                id: number;
                cor: string;
            };
        } & {
            etiquetaId: number;
            tarefaId: number;
        })[];
        criador: {
            nome: string;
            id: number;
        };
        responsavel: {
            nome: string;
            id: number;
        } | null;
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    remover(id: number): Promise<{
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    assumir(id: number, usuarioId: number): Promise<{
        responsavel: {
            nome: string;
            id: number;
        } | null;
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    liberar(id: number): Promise<{
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    atualizarStatus(id: number, status: StatusTarefa): Promise<{
        responsavel: {
            nome: string;
            id: number;
        } | null;
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    atualizarProgresso(id: number, percentual: number): Promise<{
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    }>;
    buscar(query: string): Promise<({
        setor: {
            nome: string;
            id: number;
        } | null;
        etiquetas: ({
            etiqueta: {
                nome: string;
                id: number;
                cor: string;
            };
        } & {
            etiquetaId: number;
            tarefaId: number;
        })[];
        criador: {
            nome: string;
            id: number;
        };
        responsavel: {
            nome: string;
            id: number;
        } | null;
    } & {
        descricao: string | null;
        createdAt: Date;
        id: number;
        status: import(".prisma/client").$Enums.StatusTarefa;
        updatedAt: Date;
        setorId: number | null;
        titulo: string;
        prioridade: import(".prisma/client").$Enums.PrioridadeTarefa;
        prazo: Date | null;
        responsavelId: number | null;
        percentual: number;
        criadorId: number;
    })[]>;
}
