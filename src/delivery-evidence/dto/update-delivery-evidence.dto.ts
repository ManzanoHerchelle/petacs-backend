import { PartialType } from '@nestjs/mapped-types';
import { CreateDeliveryEvidenceDto } from './create-delivery-evidence.dto';

export class UpdateDeliveryEvidenceDto extends PartialType(CreateDeliveryEvidenceDto) {}
