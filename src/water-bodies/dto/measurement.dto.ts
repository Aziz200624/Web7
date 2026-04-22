import { IsDateString, IsNumber, IsOptional, IsString } from 'class-validator';

export class MeasurementDto {
  @IsOptional()
  @IsString()
  trophicStatus?: string;

  @IsOptional()
  @IsString()
  zoobenthosGroups?: string;

  @IsOptional()
  @IsString()
  zoobenthosTaxa?: string;

  @IsOptional()
  @IsString()
  zooplanktonGroups?: string;

  @IsOptional()
  @IsString()
  zooplanktonTaxa?: string;

  @IsOptional()
  @IsString()
  phytoplanktonDev?: string;

  @IsOptional()
  @IsString()
  overgrowthDegree?: string;

  @IsOptional()
  @IsString()
  biogenicCompounds?: string;

  @IsOptional()
  @IsString()
  dissolvedGases?: string;

  @IsOptional()
  @IsString()
  turbidity?: string;

  @IsOptional()
  @IsNumber()
  overgrowthPercent?: number;

  @IsOptional()
  @IsNumber()
  potassiumSodium?: number;

  @IsOptional()
  @IsNumber()
  hydrocarbonates?: number;

  @IsOptional()
  @IsNumber()
  sulfates?: number;

  @IsOptional()
  @IsNumber()
  chlorides?: number;

  @IsOptional()
  @IsNumber()
  magnesium?: number;

  @IsOptional()
  @IsNumber()
  calcium?: number;

  @IsOptional()
  @IsNumber()
  hardness?: number;

  @IsOptional()
  @IsNumber()
  salinity?: number;

  @IsOptional()
  @IsNumber()
  mineralization?: number;

  @IsOptional()
  @IsNumber()
  permanganateOxid?: number;

  @IsOptional()
  @IsNumber()
  ph?: number;

  @IsOptional()
  @IsDateString()
  recordDate?: string;
}
