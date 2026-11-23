import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeliveryEvidence } from './entities/delivery-evidence.entity';
import { Disbursement } from '../disbursements/entities/disbursement.entity';
import { CreateDeliveryEvidenceDto } from './dto/create-delivery-evidence.dto';
import { UpdateDeliveryEvidenceDto } from './dto/update-delivery-evidence.dto';

@Injectable()
export class DeliveryEvidenceService {
  constructor(
    @InjectRepository(DeliveryEvidence)
    private evidenceRepository: Repository<DeliveryEvidence>,
    @InjectRepository(Disbursement)
    private disbursementRepository: Repository<Disbursement>,
  ) {}

  async create(dto: CreateDeliveryEvidenceDto, userId: number) {
    const disbursement = await this.disbursementRepository.findOne({
      where: { disbursementId: dto.disbursementId },
    });
    if (!disbursement) {
      throw new NotFoundException(`No disbursement exists with ID ${dto.disbursementId}.`);
    }

    const evidence = this.evidenceRepository.create({
      ...dto,
      uploadedByUserId: userId,
      mediaTimestamp: new Date(dto.mediaTimestamp),
    });
    return await this.evidenceRepository.save(evidence);
  }

  async findAll() {
    return await this.evidenceRepository.find({
      relations: { disbursement: true, uploadedBy: true },
    });
  }

  async findOne(id: number) {
    const evidence = await this.evidenceRepository.findOne({
      where: { evidenceId: id },
      relations: { disbursement: true, uploadedBy: true },
    });
    if (!evidence) throw new NotFoundException(`No delivery evidence exists with ID ${id}.`);
    return evidence;
  }

  async update(id: number, dto: UpdateDeliveryEvidenceDto) {
    const evidence = await this.findOne(id);
    Object.assign(evidence, dto);
    return await this.evidenceRepository.save(evidence);
  }

  async remove(id: number) {
    const evidence = await this.findOne(id);
    await this.evidenceRepository.remove(evidence);
  }
}
