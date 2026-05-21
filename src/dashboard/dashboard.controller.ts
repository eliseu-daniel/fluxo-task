import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DashboardController {
  constructor(private dashboardService: DashboardService) {}

  @Get('gestor')
  @Roles('gestor')
  gestor() {
    return this.dashboardService.gestor();
  }

  @Get('funcionario')
  funcionario(@CurrentUser() user: any) {
    return this.dashboardService.funcionario(user.id);
  }
}
