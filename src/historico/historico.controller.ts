import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { HistoricoService } from './historico.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tarefas/:tarefaId/historico')
@UseGuards(JwtAuthGuard)
export class HistoricoController {
  constructor(private historicoService: HistoricoService) {}

  @Get()
  findAll(@Param('tarefaId', ParseIntPipe) tarefaId: number) {
    return this.historicoService.findAll(tarefaId);
  }
}
