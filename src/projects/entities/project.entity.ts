import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Disbursement } from '../../disbursements/entities/disbursement.entity';
import { AnomalyReport } from '../../anomaly-reports/entities/anomaly-report.entity';

export enum ProjectStatus {
  BIDDING = 'Bidding',
  APPROVED = 'Approved',
  IN_PROGRESS = 'In-Progress',
  COMPLETED = 'Completed',
  FLAGGED = 'Flagged',
}

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  projectId: number;

  @Column({ length: 200 })
  projectTitle: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  allocatedBudget: number;

  @Column({ length: 100 })
  locationGps: string;

  @Column({ type: 'enum', enum: ProjectStatus, default: ProjectStatus.BIDDING })
  status: ProjectStatus;

  @Column()
  createdByUserId: number;

  @ManyToOne(() => User, (user) => user.projects, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'createdByUserId' })
  createdBy: User;

  @OneToMany(() => Disbursement, (disbursement) => disbursement.project)
  disbursements: Disbursement[];

  @OneToMany(() => AnomalyReport, (report) => report.project)
  anomalyReports: AnomalyReport[];
}
