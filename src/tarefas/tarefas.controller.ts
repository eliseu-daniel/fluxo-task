import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe, UseGuards, Query } from '@nestjs/common';
import { TarefasService } from './tarefas.service';
import { CreateTarefaDto, UpdateTarefaDto } from './dto/create-tarefa.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('tarefas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TarefasController {
  constructor(private tarefasService: TarefasService) {}

  @Post()
  create(@Body() dto: CreateTarefaDto, @CurrentUser() user: any) {
    return this.tarefasService.create(dto, user.id);
  }

  @Get()
  findAll(@Query() filters: { status?: string; setorId?: string; responsavelId?: string; prioridade?: string }) {
    return this.tarefasService.findAll({
      ...filters,
      setorId: filters.setorId ? +filters.setorId : undefined,
      responsavelId: filters.responsavelId ? +filters.responsavelId : undefined,
    });
  }

  @Get('buscar')
  buscar(@Query('q') query: string) {
    return this.tarefasService.buscar(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tarefasService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTarefaDto) {
    return this.tarefasService.update(id, dto);
  }

  @Delete(':id')
  @Roles('gestor')
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.tarefasService.remover(id);
  }

  @Patch(':id/assumir')
  assumir(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
    return this.tarefasService.assumir(id, user.id);
  }

  @Patch(':id/liberar')
  liberar(@Param('id', ParseIntPipe) id: number) {
    return this.tarefasService.liberar(id);
  }

  @Patch(':id/status')
  atualizarStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: any) {
    return this.tarefasService.atualizarStatus(id, status);
  }

  @Patch(':id/progresso')
  atualizarProgresso(@Param('id', ParseIntPipe) id: number, @Body('percentual') percentual: number) {
    return this.tarefasService.atualizarProgresso(id, percentual);
  }
}
