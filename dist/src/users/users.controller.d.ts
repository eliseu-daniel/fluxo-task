import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    create(dto: CreateUserDto): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        email: string;
        tipo: import(".prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }>;
    findAllFuncionarios(): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        email: string;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }[]>;
    findAll(): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        email: string;
        tipo: import(".prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }[]>;
    findMe(user: any): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        email: string;
        tipo: import(".prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }>;
    updateMe(user: any, dto: {
        nome?: string;
        cargo?: string;
        senha?: string;
    }): Promise<{
        nome: string;
        id: number;
        email: string;
        tipo: import(".prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }>;
    findOne(id: number): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        email: string;
        tipo: import(".prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }>;
    update(id: number, dto: UpdateUserDto): Promise<{
        nome: string;
        createdAt: Date;
        id: number;
        email: string;
        tipo: import(".prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }>;
    desativar(id: number): Promise<{
        nome: string;
        id: number;
        email: string;
        status: import(".prisma/client").$Enums.StatusUsuario;
    }>;
    ativar(id: number): Promise<{
        nome: string;
        id: number;
        email: string;
        status: import(".prisma/client").$Enums.StatusUsuario;
    }>;
}
