import { IsString, IsOptional } from 'class-validator';

export class CreateTemplateDto {
  @IsString()
  nome: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  checklist?: any;
}

export class UpdateTemplateDto {
  @IsOptional()
  @IsString()
  nome?: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  checklist?: any;
}
