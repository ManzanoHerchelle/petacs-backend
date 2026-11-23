import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnomalyReportsService } from './anomaly-reports.service';
import { AnomalyReportsController } from './anomaly-reports.controller';
import { AnomalyReport } from './entities/anomaly-report.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AnomalyReport])],
  controllers: [AnomalyReportsController],
  providers: [AnomalyReportsService],
})
export class AnomalyReportsModule {}
