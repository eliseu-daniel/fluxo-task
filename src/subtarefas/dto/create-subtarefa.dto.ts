import { IsInt } from 'class-validator';

export class CreateSubtarefaDto {
  @IsInt()
  tarefaFilhaId: number;
}
