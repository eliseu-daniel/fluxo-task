"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const prisma_service_1 = require("../prisma/prisma.service");
let AuthService = class AuthService {
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async login(email, senha) {
        const usuario = await this.prisma.usuario.findUnique({ where: { email } });
        if (!usuario)
            throw new common_1.UnauthorizedException('Email ou senha inválidos');
        if (usuario.status === 'inativo')
            throw new common_1.UnauthorizedException('Usuário inativo');
        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida)
            throw new common_1.UnauthorizedException('Email ou senha inválidos');
        const payload = { sub: usuario.id, email: usuario.email, tipo: usuario.tipo };
        return {
            access_token: this.jwtService.sign(payload),
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo,
                cargo: usuario.cargo,
                setorId: usuario.setorId,
            },
        };
    }
    async recuperarSenha(email) {
        const usuario = await this.prisma.usuario.findUnique({ where: { email } });
        if (!usuario)
            return { message: 'Se o email existir, receberá instruções' };
        return { message: 'Se o email existir, receberá instruções' };
    }
    async validateUser(userId) {
        return this.prisma.usuario.findUnique({
            where: { id: userId },
            select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true },
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map