import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stay } from '../entities/stay.entity';

@Injectable()
export class StaysRepository {
  constructor(
    @InjectRepository(Stay)
    private readonly staysRepository: Repository<Stay>,
  ) {}

  async create(stay: Partial<Stay>): Promise<Stay> {
    const newStay = this.staysRepository.create(stay);
    return await this.staysRepository.save(newStay);
  }

  async findById(id: string): Promise<Stay> {
    const stay = await this.staysRepository.findOne({
      where: { id },
      relations: ['vehicle'],
    });

    if (!stay) {
      throw new NotFoundException(`Stay with ID ${id} not found`);
    }

    return stay;
  }

  async findAll(): Promise<Stay[]> {
    return await this.staysRepository.find({
      relations: ['vehicle'],
    });
  }

  async update(id: string, stay: Partial<Stay>): Promise<Stay> {
    await this.staysRepository.update(id, stay);
    return await this.findById(id);
  }

  async delete(id: string): Promise<void> {
    const result = await this.staysRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Stay with ID ${id} not found`);
    }
  }
}
