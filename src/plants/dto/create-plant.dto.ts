import { IsString, IsNumber, IsDateString, IsUrl, IsOptional, Min, Max } from 'class-validator';

export class CreatePlantDto {
  @IsString()
  name: string;

  @IsString()
  species: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUrl()
  imageUrl: string;

  @IsDateString()
  purchaseDate: string;

  @IsNumber()
  @Min(0.1)
  @Max(10)
  waterAmount: number;

  @IsNumber()
  @Min(1)
  @Max(365)
  waterFrequency: number;
}