import { TipoUsuario } from '@prisma/client';
export declare class CreateUserDto {
    nome: string;
    email: string;
    senha: string;
    tipo?: TipoUsuario;
    cargo?: string;
    setorId?: number;
}
