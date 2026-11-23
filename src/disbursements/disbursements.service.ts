import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Disbursement } from './entities/disbursement.entity';
import { Project } from '../projects/entities/project.entity';
import { Vendor, ComplianceStatus } from '../vendors/entities/vendor.entity';
import { CreateDisbursementDto } from './dto/create-disbursement.dto';
import { UpdateDisbursementDto } from './dto/update-disbursement.dto';

@Injectable()
export class DisbursementsService {
  constructor(
    @InjectRepository(Disbursement)
    private disbursementRepository: Repository<Disbursement>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
    @InjectRepository(Vendor)
    private vendorRepository: Repository<Vendor>,
  ) {}

  async create(dto: CreateDisbursementDto) {
    const project = await this.projectRepository.findOne({ where: { projectId: dto.projectId } });
    if (!project) throw new NotFoundException(`No project exists with ID ${dto.projectId}.`);

    const vendor = await this.vendorRepository.findOne({ where: { vendorId: dto.vendorId } });
    if (!vendor) throw new NotFoundException(`No vendor exists with ID ${dto.vendorId}.`);

    if (vendor.complianceStatus !== ComplianceStatus.ACTIVE) {
      throw new BadRequestException(`Cannot disburse funds to a ${vendor.complianceStatus} vendor.`);
    }

    const existingRef = await this.disbursementRepository.findOne({
      where: { bankReferenceNumber: dto.bankReferenceNumber },
    });
    if (existingRef) throw new ConflictException('Bank reference number already exists.');

    const disbursement = this.disbursementRepository.create({
      ...dto,
      releaseDate: new Date(dto.releaseDate),
    });
    return await this.disbursementRepository.save(disbursement);
  }

  async findAll() {
    return await this.disbursementRepository.find({
      relations: { project: true, vendor: true, evidence: true },
    });
  }

  async findOne(id: number) {
    const disbursement = await this.disbursementRepository.findOne({
      where: { disbursementId: id },
      relations: { project: true, vendor: true, evidence: true },
    });
    if (!disbursement) throw new NotFoundException(`No disbursement exists with ID ${id}.`);
    return disbursement;
  }

  async update(id: number, dto: UpdateDisbursementDto) {
    const disbursement = await this.findOne(id);
    Object.assign(disbursement, dto);
    return await this.disbursementRepository.save(disbursement);
  }

  async remove(id: number) {
    const disbursement = await this.findOne(id);
    await this.disbursementRepository.remove(disbursement);
  }
}
