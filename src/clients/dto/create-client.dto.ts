import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEmail, Length } from 'class-validator';

export class CreateClientDto {
  @ApiProperty({ example: 'João Silva', description: 'Nome do cliente' })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  @Length(3, 100, { message: 'O nome deve ter entre 3 e 100 caracteres' })
  name: string;

  @ApiProperty({ example: '+5511999999999', description: 'Telefone do cliente' })
  @IsNotEmpty({ message: 'O telefone não pode estar vazio' })
  @IsString({ message: 'O telefone deve ser uma string' })
  @Length(10, 11, { message: 'O telefone deve ter entre 11 e 11 caracteres' })
  phone: string;

  @ApiProperty({ example: 'joao@email.com', description: 'Email do cliente' })
  @IsNotEmpty({ message: 'O email não pode estar vazio' })
  @IsEmail({}, { message: 'Formato de email inválido' })
  email: string;
}
