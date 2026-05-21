import { IsString, IsOptional, IsEnum, IsDateString, IsInt, IsArray, Min, Max } from 'class-validator';
import { StatusTarefa, PrioridadeTarefa } from '@prisma/client';

export class CreateTarefaDto {
  @IsString()
  titulo: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsEnum(StatusTarefa)
  status?: StatusTarefa;

  @IsOptional()
  @IsEnum(PrioridadeTarefa)
  prioridade?: PrioridadeTarefa;

  @IsOptional()
  @IsDateString()
  prazo?: string;

  @IsOptional()
  @IsInt()
  setorId?: number;

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  etiquetasIds?: number[];
}

export class UpdateTarefaDto {
  @IsOptional()
  @IsString()
  titulo?: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsEnum(StatusTarefa)
  status?: StatusTarefa;

  @IsOptional()
  @IsEnum(PrioridadeTarefa)
  prioridade?: PrioridadeTarefa;

  @IsOptional()
  @IsDateString()
  prazo?: string;

  @IsOptional()
  @IsInt()
  setorId?: number;

  @IsOptional()
  @IsInt()
  responsavelId?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  percentual?: number;

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  etiquetasIds?: number[];
}
