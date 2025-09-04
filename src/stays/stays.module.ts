import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaysService } from './services/stays.service';
import { StaysController } from './controllers/stays.controller';
import { StaysRepository } from './repositories/stays.repository';
import { Stay } from './entities/stay.entity';
import { VehiclesModule } from '../vehicles/vehicles.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Stay]),
    VehiclesModule,
  ],
  controllers: [StaysController],
  providers: [StaysService, StaysRepository],
  exports: [StaysService],
})
export class StaysModule {}
