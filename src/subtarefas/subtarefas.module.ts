import { Module } from '@nestjs/common';
import { SubtarefasService } from './subtarefas.service';
import { SubtarefasController } from './subtarefas.controller';

@Module({
  controllers: [SubtarefasController],
  providers: [SubtarefasService],
})
export class SubtarefasModule {}
