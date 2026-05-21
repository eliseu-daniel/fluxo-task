import { IsString, IsOptional } from 'class-validator';

export class CreateEtiquetaDto {
  @IsString()
  nome: string;

  @IsOptional()
  @IsString()
  cor?: string;
}
