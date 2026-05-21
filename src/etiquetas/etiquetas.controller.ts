import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { EtiquetasService } from './etiquetas.service';
import { CreateEtiquetaDto } from './dto/create-etiqueta.dto';
import { UpdateEtiquetaDto } from './dto/update-etiqueta.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('etiquetas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EtiquetasController {
  constructor(private etiquetasService: EtiquetasService) {}

  @Post()
  @Roles('gestor')
  create(@Body() dto: CreateEtiquetaDto) {
    return this.etiquetasService.create(dto);
  }

  @Get()
  findAll() {
    return this.etiquetasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.etiquetasService.findOne(id);
  }

  @Patch(':id')
  @Roles('gestor')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEtiquetaDto) {
    return this.etiquetasService.update(id, dto);
  }

  @Delete(':id')
  @Roles('gestor')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.etiquetasService.remove(id);
  }
}
