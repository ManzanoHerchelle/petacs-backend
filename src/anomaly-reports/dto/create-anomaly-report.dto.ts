import { IsNumber, IsEnum, IsString, IsNotEmpty } from 'class-validator';
import { ReportType } from '../entities/anomaly-report.entity';

export class CreateAnomalyReportDto {
  @IsNumber()
  projectId: number;

  @IsEnum(ReportType)
  reportType: ReportType;

  @IsString()
  @IsNotEmpty()
  description: string;
}
