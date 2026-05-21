import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { DependenciasService } from './dependencias.service';
import { CreateDependenciaDto } from './dto/create-dependencia.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('tarefas/:tarefaId/dependencias')
@UseGuards(JwtAuthGuard)
export class DependenciasController {
  constructor(private dependenciasService: DependenciasService) {}

  @Post()
  create(@Param('tarefaId', ParseIntPipe) tarefaId: number, @Body() dto: CreateDependenciaDto) {
    return this.dependenciasService.create(tarefaId, dto);
  }

  @Get()
  findAll(@Param('tarefaId', ParseIntPipe) tarefaId: number) {
    return this.dependenciasService.findAll(tarefaId);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.dependenciasService.remove(id);
  }
}
