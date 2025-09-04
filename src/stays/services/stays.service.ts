import { BadRequestException, Injectable } from '@nestjs/common';
import { StaysRepository } from '../repositories/stays.repository';
import { RegisterStayDto } from '../dto/register-stay.dto';
import { CloseStayDto } from '../dto/close-stay.dto';
import { VehiclesService } from '../../vehicles/services/vehicles.service';
import { Stay } from '../entities/stay.entity';

@Injectable()
export class StaysService {
    private readonly pricePerHour = 10.00; // Preço por hora em reais

    constructor(
        private readonly staysRepository: StaysRepository,
        private readonly vehiclesService: VehiclesService,
    ) { }

    async register(registerStayDto: RegisterStayDto): Promise<Stay> {
        const vehicle = await this.vehiclesService.findOne(registerStayDto.vehicleId);

        const stay = new Stay();
        stay.vehicle = vehicle;
        stay.entryDate = new Date();

        return await this.staysRepository.create(stay);
    }

    async calculate(stayId: string): Promise<number> {
        const stay = await this.staysRepository.findById(stayId);
        if (!stay.entryDate) {
            throw new Error('Estadia não possui data de entrada');
        }

        const now = new Date();
        const duration = (now.getTime() - stay.entryDate.getTime()) / (1000 * 60 * 60); // Duração em horas
        const rounded = Math.ceil(duration);
        return Number((rounded * this.pricePerHour).toFixed(2));
    }

    async close(closeStayDto: CloseStayDto): Promise<Stay> {
        const stay = await this.staysRepository.findById(closeStayDto.stayId);

        if (!stay.isActive) {
            throw new BadRequestException('Estadia já foi encerrada');
        }

        stay.exitDate = new Date();
        stay.totalAmount = await this.calculate(closeStayDto.stayId);
        const duration = (stay.exitDate.getTime() - stay.entryDate.getTime()) / (1000 * 60 * 60); // Duration in hours    
        stay.duration = Math.ceil(duration);

        stay.isActive = false;

        return await this.staysRepository.update(stay.id, stay);
    }

    async findAll(): Promise<Stay[]> {
        return await this.staysRepository.findAll();
    }

    async findOne(id: string): Promise<Stay> {
        return await this.staysRepository.findById(id);
    }

    async remove(id: string): Promise<void> {
        await this.staysRepository.delete(id);
    }
}
