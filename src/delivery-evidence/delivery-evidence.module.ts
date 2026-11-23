import { Module } from '@nestjs/common';
import { DeliveryEvidenceService } from './delivery-evidence.service';
import { DeliveryEvidenceController } from './delivery-evidence.controller';

@Module({
  controllers: [DeliveryEvidenceController],
  providers: [DeliveryEvidenceService],
})
export class DeliveryEvidenceModule {}
