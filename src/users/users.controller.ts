import { Controller, Get, Post, Body, Param, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('usuarios')
  @Roles('gestor')
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Get('funcionarios')
  @Roles('gestor')
  findAllFuncionarios() {
    return this.usersService.findAllFuncionarios();
  }

  @Get('usuarios')
  @Roles('gestor')
  findAll() {
    return this.usersService.findAll();
  }

  @Get('usuarios/me')
  findMe(@CurrentUser() user: any) {
    return this.usersService.findOne(user.id);
  }

  @Patch('usuarios/me')
  updateMe(@CurrentUser() user: any, @Body() dto: { nome?: string; cargo?: string; senha?: string }) {
    return this.usersService.updateProfile(user.id, dto);
  }

  @Get('usuarios/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Patch('usuarios/:id')
  @Roles('gestor')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  @Patch('usuarios/:id/desativar')
  @Roles('gestor')
  desativar(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.desativar(id);
  }

  @Patch('usuarios/:id/ativar')
  @Roles('gestor')
  ativar(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.ativar(id);
  }
}
