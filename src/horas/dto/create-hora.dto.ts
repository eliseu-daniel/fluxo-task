import { IsInt, IsDateString, IsOptional } from 'class-validator';

export class CreateHoraDto {
  @IsDateString()
  inicio: string;

  @IsOptional()
  @IsDateString()
  pausa?: string;

  @IsOptional()
  @IsDateString()
  termino?: string;
}
