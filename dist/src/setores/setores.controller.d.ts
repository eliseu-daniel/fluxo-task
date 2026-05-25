import { SetoresService } from './setores.service';
import { CreateSetorDto } from './dto/create-setor.dto';
import { UpdateSetorDto } from './dto/update-setor.dto';
export declare class SetoresController {
    private setoresService;
    constructor(setoresService: SetoresService);
    create(dto: CreateSetorDto): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
    }[]>;
    findOne(id: number): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
    }>;
    update(id: number, dto: UpdateSetorDto): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
    }>;
    remove(id: number): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
    }>;
}
