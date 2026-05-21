import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SetoresService } from './setores.service';
import { CreateSetorDto } from './dto/create-setor.dto';
import { UpdateSetorDto } from './dto/update-setor.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('setores')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SetoresController {
  constructor(private setoresService: SetoresService) {}

  @Post()
  @Roles('gestor')
  create(@Body() dto: CreateSetorDto) {
    return this.setoresService.create(dto);
  }

  @Get()
  findAll() {
    return this.setoresService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.setoresService.findOne(id);
  }

  @Patch(':id')
  @Roles('gestor')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSetorDto) {
    return this.setoresService.update(id, dto);
  }

  @Delete(':id')
  @Roles('gestor')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.setoresService.remove(id);
  }
}
