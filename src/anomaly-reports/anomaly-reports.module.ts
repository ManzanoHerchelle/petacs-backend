import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnomalyReportsService } from './anomaly-reports.service';
import { AnomalyReportsController } from './anomaly-reports.controller';
import { AnomalyReport } from './entities/anomaly-report.entity';
import { Project } from '../projects/entities/project.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AnomalyReport, Project])],
  controllers: [AnomalyReportsController],
  providers: [AnomalyReportsService],
})
export class AnomalyReportsModule {}
