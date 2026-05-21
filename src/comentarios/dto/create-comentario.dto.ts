import { IsString, IsOptional, IsArray, IsInt } from 'class-validator';

export class CreateComentarioDto {
  @IsString()
  mensagem: string;

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  mencoesIds?: number[];
}
