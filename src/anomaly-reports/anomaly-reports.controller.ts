import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AnomalyReportsService } from './anomaly-reports.service';
import { CreateAnomalyReportDto } from './dto/create-anomaly-report.dto';
import { UpdateAnomalyReportDto } from './dto/update-anomaly-report.dto';

@Controller('anomaly-reports')
export class AnomalyReportsController {
  constructor(private readonly anomalyReportsService: AnomalyReportsService) {}

  @Post()
  create(@Body() createAnomalyReportDto: CreateAnomalyReportDto) {
    return this.anomalyReportsService.create(createAnomalyReportDto);
  }

  @Get()
  findAll() {
    return this.anomalyReportsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.anomalyReportsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAnomalyReportDto: UpdateAnomalyReportDto) {
    return this.anomalyReportsService.update(+id, updateAnomalyReportDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.anomalyReportsService.remove(+id);
  }
}
