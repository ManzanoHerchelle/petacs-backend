import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { User } from '../../users/entities/user.entity';

export enum ReportType {
  OVERPRICING = 'Overpricing',
  GHOST_PROJECT = 'Ghost Project',
  UNFINISHED_WORK = 'Unfinished Work',
  SUSPICIOUS_TRANSFER = 'Suspicious Transfer',
}

export enum InvestigationStatus {
  PENDING = 'Pending',
  UNDER_COA_REVIEW = 'Under COA Review',
  ESCALATED_TO_OMBUDSMAN = 'Escalated to Ombudsman',
  DISMISSED = 'Dismissed',
}

@Entity('anomaly_reports')
export class AnomalyReport {
  @PrimaryGeneratedColumn()
  reportId: number;

  @Column()
  projectId: number;

  @Column()
  submittedByUserId: number;

  @Column({ type: 'enum', enum: ReportType })
  reportType: ReportType;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: InvestigationStatus, default: InvestigationStatus.PENDING })
  investigationStatus: InvestigationStatus;

  @CreateDateColumn()
  dateSubmitted: Date;

  @ManyToOne(() => Project, (project) => project.anomalyReports, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @ManyToOne(() => User, (user) => user.reports, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'submittedByUserId' })
  submittedBy: User;
}
