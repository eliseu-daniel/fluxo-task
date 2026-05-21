import { IsString, IsEmail, IsOptional, IsEnum, IsInt } from 'class-validator';
import { TipoUsuario, StatusUsuario } from '@prisma/client';

export class CreateUserDto {
  @IsString()
  nome: string;

  @IsEmail()
  email: string;

  @IsString()
  senha: string;

  @IsOptional()
  @IsEnum(TipoUsuario)
  tipo?: TipoUsuario;

  @IsOptional()
  @IsString()
  cargo?: string;

  @IsOptional()
  @IsInt()
  setorId?: number;
}
