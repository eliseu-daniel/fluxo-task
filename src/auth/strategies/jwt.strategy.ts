import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'fluxotask-jwt-secret',
    });
  }

  async validate(payload: { sub: number; email: string; tipo: string }) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: payload.sub },
      select: { id: true, nome: true, email: true, tipo: true, cargo: true, setorId: true, status: true },
    });
    if (!usuario || usuario.status === 'inativo') {
      throw new UnauthorizedException('Acesso não autorizado');
    }
    return usuario;
  }
}
