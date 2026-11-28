import { IsString, IsNotEmpty, IsNumber, Min, IsOptional, IsEnum } from 'class-validator';
import { ProjectStatus } from '../entities/project.entity';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  projectTitle: string;

  @IsNumber()
  @Min(1)
  allocatedBudget: number;

  @IsString()
  @IsNotEmpty()
  locationGps: string;

  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;
}