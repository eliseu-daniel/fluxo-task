import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, senha: string) {
    const usuario = await this.prisma.usuario.findUnique({ where: { email } });
    if (!usuario) throw new UnauthorizedException('Email ou senha inválidos');
    if (usuario.status === 'inativo') throw new UnauthorizedException('Usuário inativo');

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) throw new UnauthorizedException('Email ou senha inválidos');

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

  async recuperarSenha(email: string) {
    const usuario = await this.prisma.usuario.findUnique({ where: { email } });
    if (!usuario) return { message: 'Se o email existir, receberá instruções' };
    // TODO: Integrar com serviço de email
    return { message: 'Se o email existir, receberá instruções' };
  }

  async validateUser(userId: number) {
    return this.prisma.usuario.findUnique({
      where: { id: userId },
      select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true },
    });
  }
}
