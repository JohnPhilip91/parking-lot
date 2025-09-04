import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, Length, Matches, IsUUID } from 'class-validator';
import { Client } from '../../clients/entities/clients.entity';

@Entity('vehicles')
export class Vehicle {
  @ApiProperty({ 
    example: '123e4567-e89b-12d3-a456-426614174000', 
    description: 'UUID do veículo' 
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;
  
  @ApiProperty({ 
    example: 'Civic', 
    description: 'Nome do veículo',
    required: true
  })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  @Column({ nullable: false })
  name: string;

  @ApiProperty({ 
    example: 'Honda', 
    description: 'Marca do veículo',
    required: true
  })
  @IsNotEmpty({ message: 'A marca não pode estar vazia' })
  @IsString({ message: 'A marca deve ser uma string' })
  @Column({ nullable: false })
  brand: string;

  @ApiProperty({ 
    example: 2023, 
    description: 'Ano do veículo',
    required: true
  })
  @IsNotEmpty({ message: 'O ano não pode estar vazio' })
  @IsNumber({}, { message: 'O ano deve ser um número' })
  @Column({ nullable: false })
  year: number;

  @ApiProperty({ 
    example: 'ABC-1234', 
    description: 'Placa do veículo (formatos aceitos: ABC-1234 ou ABC1234)',
    required: true
  })
  @IsNotEmpty({ message: 'A placa não pode estar vazia' })
  @IsString({ message: 'A placa deve ser uma string' })
  @Matches(/^[A-Z]{3}[-]?\d{4}$/, { message: 'Placa inválida. Formato: ABC1234 ou ABC-1234' })
  @Column({ nullable: false, unique: true })
  licensePlate: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID do cliente' })
  @Column({ name: 'clientId', type: 'uuid' })
  @IsUUID()
  @IsNotEmpty({ message: 'O ID do cliente não pode estar vazio' })
  clientId: string;

  @ApiProperty({ type: () => Client })
  @ManyToOne(() => Client, client => client.vehicles, { 
    nullable: false,
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'clientId' })
  client: Client;
}
