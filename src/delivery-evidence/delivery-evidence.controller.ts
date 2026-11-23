import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DeliveryEvidenceService } from './delivery-evidence.service';
import { CreateDeliveryEvidenceDto } from './dto/create-delivery-evidence.dto';
import { UpdateDeliveryEvidenceDto } from './dto/update-delivery-evidence.dto';

@Controller('delivery-evidence')
export class DeliveryEvidenceController {
  constructor(private readonly deliveryEvidenceService: DeliveryEvidenceService) {}

  @Post()
  create(@Body() createDeliveryEvidenceDto: CreateDeliveryEvidenceDto) {
    return this.deliveryEvidenceService.create(createDeliveryEvidenceDto);
  }

  @Get()
  findAll() {
    return this.deliveryEvidenceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.deliveryEvidenceService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDeliveryEvidenceDto: UpdateDeliveryEvidenceDto) {
    return this.deliveryEvidenceService.update(+id, updateDeliveryEvidenceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deliveryEvidenceService.remove(+id);
  }
}
