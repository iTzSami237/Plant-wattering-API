import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlantsModule } from './plants/plants.module';
import { WateringModule } from './watering/watering.module';
import { Plant } from './plants/plant.entity';
import { WateringEvent } from './watering/watering-event.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'plants.db',
      entities: [Plant, WateringEvent],
      synchronize: true, // Set to false in production
    }),
    PlantsModule,
    WateringModule,
  ],
})
export class AppModule {}