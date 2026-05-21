import { IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateChecklistDto {
  @IsString()
  descricao: string;

  @IsOptional()
  @IsBoolean()
  concluido?: boolean;

  @IsOptional()
  posicao?: number;
}

export class UpdateChecklistDto {
  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsBoolean()
  concluido?: boolean;

  @IsOptional()
  posicao?: number;
}
