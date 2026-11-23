import { PartialType } from '@nestjs/mapped-types';
import { CreateAnomalyReportDto } from './create-anomaly-report.dto';

export class UpdateAnomalyReportDto extends PartialType(CreateAnomalyReportDto) {}
