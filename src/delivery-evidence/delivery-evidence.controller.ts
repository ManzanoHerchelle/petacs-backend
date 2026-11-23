import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards, Req, HttpCode } from '@nestjs/common';
import { DeliveryEvidenceService } from './delivery-evidence.service';
import { CreateDeliveryEvidenceDto } from './dto/create-delivery-evidence.dto';
import { UpdateDeliveryEvidenceDto } from './dto/update-delivery-evidence.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/guards/roles.guard';
import { UserRole } from '../users/entities/user.entity';

@Controller('delivery-evidence')
export class DeliveryEvidenceController {
  constructor(private readonly deliveryEvidenceService: DeliveryEvidenceService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.FINANCE_OFFICER, UserRole.COA)
  create(@Body() createDeliveryEvidenceDto: CreateDeliveryEvidenceDto, @Req() req: any) {
    return this.deliveryEvidenceService.create(createDeliveryEvidenceDto, req.user.userId);
  }

  @Get()
  findAll() {
    return this.deliveryEvidenceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.deliveryEvidenceService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.FINANCE_OFFICER, UserRole.COA)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDeliveryEvidenceDto: UpdateDeliveryEvidenceDto) {
    return this.deliveryEvidenceService.update(id, updateDeliveryEvidenceDto);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OMBUDSMAN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deliveryEvidenceService.remove(id);
  }
}
