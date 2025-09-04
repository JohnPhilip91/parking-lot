import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Vehicle } from '../../vehicles/entities/vehicle.entity';

@Entity('stays')
export class Stay {
  @ApiProperty({ 
    example: '123e4567-e89b-12d3-a456-426614174000', 
    description: 'UUID da estadia' 
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ 
    example: '2025-08-25T10:00:00Z', 
    description: 'Data e hora de entrada do veículo' 
  })
  @Column({ type: 'timestamp' })
  entryDate: Date;

  @ApiProperty({ 
    example: '2025-08-25T15:30:00Z', 
    description: 'Data e hora de saída do veículo',
    required: false 
  })
  @Column({ type: 'timestamp', nullable: true })
  exitDate?: Date;

  @ApiProperty({ 
    example: 50.75, 
    description: 'Valor total cobrado pela estadia',
    required: false 
  })
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  totalAmount?: number;

  @ApiProperty({ 
    example: 5.5, 
    description: 'Duração da estadia em horas',
    required: false 
  })
  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  duration?: number;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID do veículo' })
  @Column({ name: 'vehicleId', type: 'uuid' })
  vehicleId: string;

  @ApiProperty({ type: () => Vehicle })
  @ManyToOne(() => Vehicle, { nullable: false })
  @JoinColumn({ name: 'vehicleId' })
  vehicle: Vehicle;

  @ApiProperty({ example: true, description: 'Indica se a estadia está ativa' })
  @Column({ default: true })
  isActive: boolean;
}
