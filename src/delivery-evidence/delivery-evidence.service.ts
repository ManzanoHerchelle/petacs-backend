import { Injectable } from '@nestjs/common';
import { CreateDeliveryEvidenceDto } from './dto/create-delivery-evidence.dto';
import { UpdateDeliveryEvidenceDto } from './dto/update-delivery-evidence.dto';

@Injectable()
export class DeliveryEvidenceService {
  create(createDeliveryEvidenceDto: CreateDeliveryEvidenceDto) {
    return 'This action adds a new deliveryEvidence';
  }

  findAll() {
    return `This action returns all deliveryEvidence`;
  }

  findOne(id: number) {
    return `This action returns a #${id} deliveryEvidence`;
  }

  update(id: number, updateDeliveryEvidenceDto: UpdateDeliveryEvidenceDto) {
    return `This action updates a #${id} deliveryEvidence`;
  }

  remove(id: number) {
    return `This action removes a #${id} deliveryEvidence`;
  }
}
