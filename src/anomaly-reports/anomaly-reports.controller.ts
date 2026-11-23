import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards, Req, HttpCode } from '@nestjs/common';
import { AnomalyReportsService } from './anomaly-reports.service';
import { CreateAnomalyReportDto } from './dto/create-anomaly-report.dto';
import { UpdateAnomalyReportDto } from './dto/update-anomaly-report.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/guards/roles.guard';
import { UserRole } from '../users/entities/user.entity';

@Controller('anomaly-reports')
export class AnomalyReportsController {
  constructor(private readonly anomalyReportsService: AnomalyReportsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createAnomalyReportDto: CreateAnomalyReportDto, @Req() req: any) {
    return this.anomalyReportsService.create(createAnomalyReportDto, req.user.userId);
  }

  @Get()
  findAll() {
    return this.anomalyReportsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.anomalyReportsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.COA, UserRole.OMBUDSMAN)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateAnomalyReportDto: UpdateAnomalyReportDto) {
    return this.anomalyReportsService.update(id, updateAnomalyReportDto);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OMBUDSMAN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.anomalyReportsService.remove(id);
  }
}
