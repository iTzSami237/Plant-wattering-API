import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlantsController } from './plants.controller';
import { PlantsService } from './plants.service';
import { Plant } from './plant.entity';
import { WateringEvent } from '../watering/watering-event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Plant, WateringEvent])],
  controllers: [PlantsController],
  providers: [PlantsService],
  exports: [PlantsService],
})
export class PlantsModule {}