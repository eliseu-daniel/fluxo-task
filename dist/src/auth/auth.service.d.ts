import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(email: string, senha: string): Promise<{
        access_token: string;
        usuario: {
            id: number;
            nome: string;
            email: string;
            tipo: import(".prisma/client").$Enums.TipoUsuario;
            cargo: string | null;
            setorId: number | null;
        };
    }>;
    recuperarSenha(email: string): Promise<{
        message: string;
    }>;
    validateUser(userId: number): Promise<{
        nome: string;
        id: number;
        email: string;
        tipo: import(".prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import(".prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    } | null>;
}
