import { Controller, Get, Post, Param, Delete, ParseIntPipe, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { AnexosService } from './anexos.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('tarefas/:tarefaId/anexos')
@UseGuards(JwtAuthGuard)
export class AnexosController {
  constructor(private anexosService: AnexosService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueSuffix + extname(file.originalname));
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  create(@Param('tarefaId', ParseIntPipe) tarefaId: number, @UploadedFile() file: Express.Multer.File) {
    return this.anexosService.create(tarefaId, file);
  }

  @Get()
  findAll(@Param('tarefaId', ParseIntPipe) tarefaId: number) {
    return this.anexosService.findAll(tarefaId);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.anexosService.remove(id);
  }
}
