import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards, HttpCode } from '@nestjs/common';
import { DisbursementsService } from './disbursements.service';
import { CreateDisbursementDto } from './dto/create-disbursement.dto';
import { UpdateDisbursementDto } from './dto/update-disbursement.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/guards/roles.guard';
import { UserRole } from '../users/entities/user.entity';

@Controller('disbursements')
export class DisbursementsController {
  constructor(private readonly disbursementsService: DisbursementsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.FINANCE_OFFICER)
  create(@Body() createDisbursementDto: CreateDisbursementDto) {
    return this.disbursementsService.create(createDisbursementDto);
  }

  @Get()
  findAll() {
    return this.disbursementsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.disbursementsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.FINANCE_OFFICER)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDisbursementDto: UpdateDisbursementDto) {
    return this.disbursementsService.update(id, updateDisbursementDto);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.OMBUDSMAN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.disbursementsService.remove(id);
  }
}
