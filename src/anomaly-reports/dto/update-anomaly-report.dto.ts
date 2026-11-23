import { IsEnum, IsOptional, IsString } from 'class-validator';
import { InvestigationStatus, ReportType } from '../entities/anomaly-report.entity';

export class UpdateAnomalyReportDto {
  @IsEnum(ReportType)
  @IsOptional()
  reportType?: ReportType;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(InvestigationStatus)
  @IsOptional()
  investigationStatus?: InvestigationStatus;
}
