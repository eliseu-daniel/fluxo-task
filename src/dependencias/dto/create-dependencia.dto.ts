import { IsInt } from 'class-validator';

export class CreateDependenciaDto {
  @IsInt()
  dependeDeId: number;
}
