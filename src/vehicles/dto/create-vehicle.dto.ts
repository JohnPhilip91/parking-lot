import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsUUID, Matches } from 'class-validator';

export class CreateVehicleDto {
    @ApiProperty({ example: 'Civic', description: 'Nome do veículo' })
    @IsNotEmpty({ message: 'O nome não pode estar vazio' })
    @IsString({ message: 'O nome deve ser uma string' })
    name: string;

    @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID do cliente' })
    @IsNotEmpty({ message: 'O ID do cliente não pode estar vazio' })
    @IsUUID('4', { message: 'ID do cliente inválido' })
    clientId: string; @ApiProperty({ example: 'Honda', description: 'Marca do veículo' })
    
    @IsNotEmpty({ message: 'A marca não pode estar vazia' })
    @IsString({ message: 'A marca deve ser uma string' })
    brand: string;

    @ApiProperty({ example: 2023, description: 'Ano do veículo' })
    @IsNotEmpty({ message: 'O ano não pode estar vazio' })
    @IsNumber({}, { message: 'O ano deve ser um número' })
    year: number;

    @ApiProperty({ example: 'ABC-1234', description: 'Placa do veículo (formatos aceitos: ABC-1234 ou ABC1234)' })
    @IsNotEmpty({ message: 'A placa não pode estar vazia' })
    @IsString({ message: 'A placa deve ser uma string' })
    @Matches(/^[A-Z]{3}[-]?\d{4}$/, { message: 'Placa inválida. Formato: ABC1234 ou ABC-1234' })
    licensePlate: string;
}
