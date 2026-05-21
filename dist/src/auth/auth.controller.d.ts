import { AuthService } from './auth.service';
import { LoginDto, RecuperarSenhaDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): Promise<{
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
    recuperarSenha(dto: RecuperarSenhaDto): Promise<{
        message: string;
    }>;
}
