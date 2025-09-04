import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNotEmpty } from 'class-validator';

export class CloseStayDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID da estadia' })
  @IsNotEmpty({ message: 'O ID da estadia não pode estar vazio' })
  @IsUUID('4', { message: 'ID da estadia inválido' })
  stayId: string;
}
