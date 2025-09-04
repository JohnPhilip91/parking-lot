import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, Matches } from 'class-validator';

export class UpdateVehicleDto {
  @ApiPropertyOptional({ example: 'Civic', description: 'Nome do veículo' })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({ example: 'Honda', description: 'Marca do veículo' })
  @IsOptional()
  @IsString({ message: 'A marca deve ser uma string' })
  brand?: string;

  @ApiPropertyOptional({ example: 2023, description: 'Ano do veículo' })
  @IsOptional()
  @IsNumber({}, { message: 'O ano deve ser um número' })
  year?: number;

  @ApiPropertyOptional({ example: 'ABC-1234', description: 'Placa do veículo (formatos aceitos: ABC-1234 ou ABC1234)' })
  @IsOptional()
  @IsString({ message: 'A placa deve ser uma string' })
  @Matches(/^[A-Z]{3}[-]?\d{4}$/, { message: 'Placa inválida. Formato: ABC1234 ou ABC-1234' })
  licensePlate?: string;
}
