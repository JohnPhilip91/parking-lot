import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsEmail, Length } from 'class-validator';

export class UpdateClientDto {
  @ApiPropertyOptional({ example: 'João Silva', description: 'Nome do cliente' })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  @Length(3, 100, { message: 'O nome deve ter entre 3 e 100 caracteres' })
  name?: string;

  @ApiPropertyOptional({ example: '+5511999999999', description: 'Telefone do cliente' })
  @IsOptional()
  @IsString({ message: 'O telefone deve ser uma string' })
  @Length(10, 15, { message: 'O telefone deve ter entre 10 e 15 caracteres' })
  phone?: string;

  @ApiPropertyOptional({ example: 'joao@email.com', description: 'Email do cliente' })
  @IsOptional()
  @IsEmail({}, { message: 'Formato de email inválido' })
  email?: string;
}
