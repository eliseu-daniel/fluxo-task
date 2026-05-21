import { Controller, Get, Patch, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { NotificacoesService } from './notificacoes.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('notificacoes')
@UseGuards(JwtAuthGuard)
export class NotificacoesController {
  constructor(private notificacoesService: NotificacoesService) {}

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.notificacoesService.findAll(user.id);
  }

  @Get('nao-lidas')
  contarNaoLidas(@CurrentUser() user: any) {
    return this.notificacoesService.contarNaoLidas(user.id);
  }

  @Patch(':id/lida')
  marcarLida(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
    return this.notificacoesService.marcarLida(id, user.id);
  }

  @Patch('ler-todas')
  marcarTodasLidas(@CurrentUser() user: any) {
    return this.notificacoesService.marcarTodasLidas(user.id);
  }
}
