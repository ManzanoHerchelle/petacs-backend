import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnomalyReport } from './entities/anomaly-report.entity';
import { Project } from '../projects/entities/project.entity';
import { CreateAnomalyReportDto } from './dto/create-anomaly-report.dto';
import { UpdateAnomalyReportDto } from './dto/update-anomaly-report.dto';

@Injectable()
export class AnomalyReportsService {
  constructor(
    @InjectRepository(AnomalyReport)
    private reportRepository: Repository<AnomalyReport>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async create(dto: CreateAnomalyReportDto, userId: number) {
    const project = await this.projectRepository.findOne({ where: { projectId: dto.projectId } });
    if (!project) throw new NotFoundException(`No project exists with ID ${dto.projectId}.`);

    const report = this.reportRepository.create({
      ...dto,
      submittedByUserId: userId,
    });
    return await this.reportRepository.save(report);
  }

  async findAll() {
    return await this.reportRepository.find({
      relations: { project: true, submittedBy: true },
    });
  }

  async findOne(id: number) {
    const report = await this.reportRepository.findOne({
      where: { reportId: id },
      relations: { project: true, submittedBy: true },
    });
    if (!report) throw new NotFoundException(`No anomaly report exists with ID ${id}.`);
    return report;
  }

  async update(id: number, dto: UpdateAnomalyReportDto) {
    const report = await this.findOne(id);
    Object.assign(report, dto);
    return await this.reportRepository.save(report);
  }

  async remove(id: number) {
    const report = await this.findOne(id);
    await this.reportRepository.remove(report);
  }
}
