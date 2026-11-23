import { IsNumber, Min, IsDateString, IsString, IsNotEmpty } from 'class-validator';

export class CreateDisbursementDto {
  @IsNumber()
  projectId: number;

  @IsNumber()
  vendorId: number;

  @IsNumber()
  @Min(1, { message: 'amountReleased must be greater than 0.' })
  amountReleased: number;

  @IsDateString()
  releaseDate: string;

  @IsString()
  @IsNotEmpty()
  bankReferenceNumber: string;
}
