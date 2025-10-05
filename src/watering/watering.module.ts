import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WateringEvent } from './watering-event.entity';
import { PlantsModule } from '../plants/plants.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([WateringEvent]),
    PlantsModule,
  ],
  exports: [TypeOrmModule],
})
export class WateringModule {}