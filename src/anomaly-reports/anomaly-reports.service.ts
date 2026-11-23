import { Injectable } from '@nestjs/common';
import { CreateAnomalyReportDto } from './dto/create-anomaly-report.dto';
import { UpdateAnomalyReportDto } from './dto/update-anomaly-report.dto';

@Injectable()
export class AnomalyReportsService {
  create(createAnomalyReportDto: CreateAnomalyReportDto) {
    return 'This action adds a new anomalyReport';
  }

  findAll() {
    return `This action returns all anomalyReports`;
  }

  findOne(id: number) {
    return `This action returns a #${id} anomalyReport`;
  }

  update(id: number, updateAnomalyReportDto: UpdateAnomalyReportDto) {
    return `This action updates a #${id} anomalyReport`;
  }

  remove(id: number) {
    return `This action removes a #${id} anomalyReport`;
  }
}
