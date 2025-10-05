import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Plant } from './plant.entity';
import { WateringEvent } from '../watering/watering-event.entity';
import { CreatePlantDto } from './dto/create-plant.dto';
import { UpdatePlantDto } from './dto/update-plant.dto';
import { WaterPlantDto } from '../watering/dto/water-plant.dto';

@Injectable()
export class PlantsService {
  constructor(
    @InjectRepository(Plant)
    private plantsRepository: Repository<Plant>,
    @InjectRepository(WateringEvent)
    private wateringRepository: Repository<WateringEvent>,
  ) {}

  async findAll(): Promise<Plant[]> {
    return this.plantsRepository.find({ 
      where: { isActive: true },
      relations: ['wateringEvents'],
      order: { 
        createdAt: 'DESC',
        wateringEvents: { wateredAt: 'DESC' } 
      }
    });
  }

  async findOne(id: number): Promise<Plant> {
    const plant = await this.plantsRepository.findOne({ 
      where: { id },
      relations: ['wateringEvents'],
      order: {
        wateringEvents: { wateredAt: 'DESC' }
      }
    });
    
    if (!plant) {
      throw new NotFoundException(`Plant with ID ${id} not found`);
    }
    
    return plant;
  }

  async create(createPlantDto: CreatePlantDto): Promise<Plant> {
    const plant = this.plantsRepository.create(createPlantDto);
    return this.plantsRepository.save(plant);
  }

  async update(id: number, updatePlantDto: UpdatePlantDto): Promise<Plant> {
    const plant = await this.findOne(id);
    const updated = this.plantsRepository.merge(plant, updatePlantDto);
    return this.plantsRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const plant = await this.findOne(id);
    plant.isActive = false;
    await this.plantsRepository.save(plant);
  }

  async waterPlant(plantId: number, waterPlantDto: WaterPlantDto): Promise<WateringEvent> {
    const plant = await this.findOne(plantId);
    
    const wateringEvent = this.wateringRepository.create({
      plantId,
      waterAmount: waterPlantDto.waterAmount,
      notes: waterPlantDto.notes,
    });
    
    return this.wateringRepository.save(wateringEvent);
  }

  async getWateringHistory(plantId: number): Promise<WateringEvent[]> {
    await this.findOne(plantId); // Vérifie que la plante existe
    
    return this.wateringRepository.find({
      where: { plantId },
      order: { wateredAt: 'DESC' },
    });
  }

  async getPlantsNeedingWater(): Promise<Plant[]> {
    const plants = await this.findAll();
    const today = new Date();
    
    return plants.filter(plant => {
      const lastWatering = plant.wateringEvents?.[0]?.wateredAt;
      if (!lastWatering) return true;
      
      const nextWateringDate = new Date(lastWatering);
      nextWateringDate.setDate(nextWateringDate.getDate() + plant.waterFrequency);
      
      return today >= nextWateringDate;
    });
  }

  async getPlantStats(plantId: number) {
    const plant = await this.findOne(plantId);
    const wateringEvents = await this.getWateringHistory(plantId);
    
    const totalWaterUsed = wateringEvents.reduce((sum, event) => sum + event.waterAmount, 0);
    const averageWaterPerEvent = wateringEvents.length > 0 ? totalWaterUsed / wateringEvents.length : 0;
    
    return {
      plant,
      stats: {
        totalWaterings: wateringEvents.length,
        totalWaterUsed,
        averageWaterPerEvent,
        lastWatered: wateringEvents[0]?.wateredAt || null,
      }
    };
  }
}