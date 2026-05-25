import { Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private prisma;
    constructor(prisma: PrismaService);
    validate(payload: {
        sub: number;
        email: string;
        tipo: string;
    }): Promise<{
        nome: string;
        id: number;
        email: string;
        tipo: import("@prisma/client").$Enums.TipoUsuario;
        cargo: string | null;
        status: import("@prisma/client").$Enums.StatusUsuario;
        setorId: number | null;
    }>;
}
export {};
