import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Vehicle } from '../../vehicles/entities/vehicle.entity';

@Entity('clients')
export class Client {
  @ApiProperty({ example: 1, description: 'ID do cliente' })
  @PrimaryGeneratedColumn('uuid')
  id: string;
  
  @ApiProperty({ example: 'João Santos', description: 'Nome do cliente' })
  @Column()
  name: string;

  @ApiProperty({ example: '+5511999999999', description: 'Telefone do cliente' })
  @Column()
  phone: string;

  @ApiProperty({ example: 'joao@email.com', description: 'Email do cliente' })
  @Column()
  email: string;

  @ApiProperty({ type: () => [Vehicle], description: 'Veículos do cliente' })
  @OneToMany(() => Vehicle, vehicle => vehicle.client)
  vehicles: Vehicle[];
}
