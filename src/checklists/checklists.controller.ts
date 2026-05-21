import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ChecklistsService } from './checklists.service';
import { CreateChecklistDto, UpdateChecklistDto } from './dto/create-checklist.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tarefas/:tarefaId/checklists')
@UseGuards(JwtAuthGuard)
export class ChecklistsController {
  constructor(private checklistsService: ChecklistsService) {}

  @Post()
  create(@Param('tarefaId', ParseIntPipe) tarefaId: number, @Body() dto: CreateChecklistDto) {
    return this.checklistsService.create(tarefaId, dto);
  }

  @Get()
  findAll(@Param('tarefaId', ParseIntPipe) tarefaId: number) {
    return this.checklistsService.findAll(tarefaId);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateChecklistDto) {
    return this.checklistsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.checklistsService.remove(id);
  }
}
