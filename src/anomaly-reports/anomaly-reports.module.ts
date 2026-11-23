import { Module } from '@nestjs/common';
import { AnomalyReportsService } from './anomaly-reports.service';
import { AnomalyReportsController } from './anomaly-reports.controller';

@Module({
  controllers: [AnomalyReportsController],
  providers: [AnomalyReportsService],
})
export class AnomalyReportsModule {}
