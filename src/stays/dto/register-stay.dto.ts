import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNotEmpty } from 'class-validator';

export class RegisterStayDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID do veículo' })
  @IsNotEmpty({ message: 'O ID do veículo não pode estar vazio' })
  @IsUUID('4', { message: 'ID do veículo inválido' })
  vehicleId: string;
}
