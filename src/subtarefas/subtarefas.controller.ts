import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SubtarefasService } from './subtarefas.service';
import { CreateSubtarefaDto } from './dto/create-subtarefa.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tarefas/:tarefaId/subtarefas')
@UseGuards(JwtAuthGuard)
export class SubtarefasController {
  constructor(private subtarefasService: SubtarefasService) {}

  @Post()
  create(@Param('tarefaId', ParseIntPipe) tarefaId: number, @Body() dto: CreateSubtarefaDto) {
    return this.subtarefasService.create(tarefaId, dto);
  }

  @Get()
  findAll(@Param('tarefaId', ParseIntPipe) tarefaId: number) {
    return this.subtarefasService.findAll(tarefaId);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.subtarefasService.remove(id);
  }
}
