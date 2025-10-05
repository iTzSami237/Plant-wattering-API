import { IsNumber, IsOptional, IsString, Min, Max } from 'class-validator';

export class WaterPlantDto {
  @IsNumber()
  @Min(0.1)
  @Max(10)
  waterAmount: number;

  @IsString()
  @IsOptional()
  notes?: string;
}