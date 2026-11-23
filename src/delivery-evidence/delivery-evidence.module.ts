import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeliveryEvidenceService } from './delivery-evidence.service';
import { DeliveryEvidenceController } from './delivery-evidence.controller';
import { DeliveryEvidence } from './entities/delivery-evidence.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeliveryEvidence])],
  controllers: [DeliveryEvidenceController],
  providers: [DeliveryEvidenceService],
})
export class DeliveryEvidenceModule {}
