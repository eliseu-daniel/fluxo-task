import { PrismaService } from '../prisma/prisma.service';
import { CreateEtiquetaDto } from './dto/create-etiqueta.dto';
import { UpdateEtiquetaDto } from './dto/update-etiqueta.dto';
export declare class EtiquetasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateEtiquetaDto): Promise<{
        nome: string;
        id: number;
        cor: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        nome: string;
        id: number;
        cor: string;
    }[]>;
    findOne(id: number): Promise<{
        nome: string;
        id: number;
        cor: string;
    }>;
    update(id: number, dto: UpdateEtiquetaDto): Promise<{
        nome: string;
        id: number;
        cor: string;
    }>;
    remove(id: number): Promise<{
        nome: string;
        id: number;
        cor: string;
    }>;
}
