import { IsOptional, IsString } from 'class-validator';
import { IsNumber } from 'class-validator';

export class WaterBodyDto {
  @IsOptional()
  @IsString()
  cadastralNumber?: string;

  @IsOptional()
  @IsString()
  locationDesc?: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  district?: string;

  @IsOptional()
  @IsNumber()
  longitude?: number;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsString()
  boundaries?: string;

  @IsOptional()
  passport?: {
    invertebrates?: string;
    mammals?: string;
    ichthyofauna?: string;
    waterProtectionStrip?: string;
    waterProtectionZone?: string;
    economicDesc?: string;
    fisheryType?: string;
    fishProductivity?: number;
    volumeMinM3?: number;
    avgDepthM?: number;
    maxDepthM?: number;
    currentDepthM?: number;
    catchmentAreaSqKm?: number;
    coastlineDevelopment?: number;
    coastlineLengthKm?: number;
    maxWidthKm?: number;
    lengthKm?: number;
    altitudeM?: number;
    overgrowthAreaHa?: number;
    areaHa?: number;
  };
}
