import { Controller, Get, Post, Body, Param, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { HorasService } from './horas.service';
import { CreateHoraDto } from './dto/create-hora.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller()
@UseGuards(JwtAuthGuard)
export class HorasController {
  constructor(private horasService: HorasService) {}

  @Post('tarefas/:tarefaId/horas')
  create(@Param('tarefaId', ParseIntPipe) tarefaId: number, @Body() dto: CreateHoraDto, @CurrentUser() user: any) {
    return this.horasService.create(tarefaId, dto, user.id);
  }

  @Get('tarefas/:tarefaId/horas')
  findAll(@Param('tarefaId', ParseIntPipe) tarefaId: number) {
    return this.horasService.findAll(tarefaId);
  }

  @Get('minhas-horas')
  findByUser(@CurrentUser() user: any) {
    return this.horasService.findByUser(user.id);
  }

  @Patch('horas/:id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateHoraDto>) {
    return this.horasService.update(id, dto);
  }
}
