import { StatusTarefa, PrioridadeTarefa } from '@prisma/client';
export declare class CreateTarefaDto {
    titulo: string;
    descricao?: string;
    status?: StatusTarefa;
    prioridade?: PrioridadeTarefa;
    prazo?: string;
    setorId?: number;
    etiquetasIds?: number[];
}
export declare class UpdateTarefaDto {
    titulo?: string;
    descricao?: string;
    status?: StatusTarefa;
    prioridade?: PrioridadeTarefa;
    prazo?: string;
    setorId?: number;
    responsavelId?: number;
    percentual?: number;
    etiquetasIds?: number[];
}
