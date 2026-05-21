import { TemplatesService } from './templates.service';
import { CreateTemplateDto, UpdateTemplateDto } from './dto/create-template.dto';
export declare class TemplatesController {
    private templatesService;
    constructor(templatesService: TemplatesService);
    create(dto: CreateTemplateDto, user: any): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
        checklist: import("@prisma/client/runtime/library").JsonValue | null;
        criadorId: number;
    }>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
        checklist: import("@prisma/client/runtime/library").JsonValue | null;
        criadorId: number;
    }[]>;
    findOne(id: number): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
        checklist: import("@prisma/client/runtime/library").JsonValue | null;
        criadorId: number;
    }>;
    update(id: number, dto: UpdateTemplateDto): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
        checklist: import("@prisma/client/runtime/library").JsonValue | null;
        criadorId: number;
    }>;
    remove(id: number): Promise<{
        nome: string;
        descricao: string | null;
        createdAt: Date;
        id: number;
        checklist: import("@prisma/client/runtime/library").JsonValue | null;
        criadorId: number;
    }>;
}
