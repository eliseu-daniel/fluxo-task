import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ComentariosService } from './comentarios.service';
import { CreateComentarioDto } from './dto/create-comentario.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('tarefas/:tarefaId/comentarios')
@UseGuards(JwtAuthGuard)
export class ComentariosController {
  constructor(private comentariosService: ComentariosService) {}

  @Post()
  create(
    @Param('tarefaId', ParseIntPipe) tarefaId: number,
    @Body() dto: CreateComentarioDto,
    @CurrentUser() user: any,
  ) {
    return this.comentariosService.create(tarefaId, dto, user.id);
  }

  @Get()
  findAll(@Param('tarefaId', ParseIntPipe) tarefaId: number) {
    return this.comentariosService.findAll(tarefaId);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.comentariosService.remove(id);
  }
}
