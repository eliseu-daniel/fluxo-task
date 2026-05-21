import { IsString, IsOptional } from 'class-validator';

export class CreateSetorDto {
  @IsString()
  nome: string;

  @IsOptional()
  @IsString()
  descricao?: string;
}
