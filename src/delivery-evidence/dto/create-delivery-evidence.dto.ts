import { IsNumber, IsString, IsNotEmpty, IsDateString } from 'class-validator';

export class CreateDeliveryEvidenceDto {
  @IsNumber()
  disbursementId: number;

  @IsString()
  @IsNotEmpty()
  filePath: string;

  @IsString()
  @IsNotEmpty()
  gpsCoordinates: string;

  @IsDateString()
  mediaTimestamp: string;
}
