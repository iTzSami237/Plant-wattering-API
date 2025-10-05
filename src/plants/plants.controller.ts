import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  ParseIntPipe,
  HttpCode,
  HttpStatus 
} from '@nestjs/common';
import { PlantsService } from './plants.service';
import { Plant } from './plant.entity';
import { WateringEvent } from '../watering/watering-event.entity';
import { CreatePlantDto } from './dto/create-plant.dto';
import { UpdatePlantDto } from './dto/update-plant.dto';
import { WaterPlantDto } from '../watering/dto/water-plant.dto';

@Controller('plants')
export class PlantsController {
  constructor(private readonly plantsService: PlantsService) {}

  @Get()
  async findAll(): Promise<Plant[]> {
    return this.plantsService.findAll();
  }

  @Get('needing-water')
  async findPlantsNeedingWater(): Promise<Plant[]> {
    return this.plantsService.getPlantsNeedingWater();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Plant> {
    return this.plantsService.findOne(id);
  }

  @Get(':id/stats')
  async getPlantStats(@Param('id', ParseIntPipe) id: number) {
    return this.plantsService.getPlantStats(id);
  }

  @Post()
  async create(@Body() createPlantDto: CreatePlantDto): Promise<Plant> {
    return this.plantsService.create(createPlantDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updatePlantDto: UpdatePlantDto
  ): Promise<Plant> {
    return this.plantsService.update(id, updatePlantDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.plantsService.remove(id);
  }

  @Post(':id/water')
  async waterPlant(
    @Param('id', ParseIntPipe) id: number,
    @Body() waterPlantDto: WaterPlantDto,
  ): Promise<WateringEvent> {
    return this.plantsService.waterPlant(id, waterPlantDto);
  }

  @Get(':id/watering-history')
  async getWateringHistory(@Param('id', ParseIntPipe) id: number): Promise<WateringEvent[]> {
    return this.plantsService.getWateringHistory(id);
  }
}