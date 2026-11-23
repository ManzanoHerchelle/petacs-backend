import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { DeliveryEvidence } from '../../delivery-evidence/entities/delivery-evidence.entity';
import { AnomalyReport } from '../../anomaly-reports/entities/anomaly-report.entity';

export enum UserRole {
  TAXPAYER = 'Taxpayer',
  FINANCE_OFFICER = 'FinanceOfficer',
  COA = 'COA',
  OMBUDSMAN = 'Ombudsman',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  userId: number;

  @Column({ length: 150 })
  fullName: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 255, select: false })
  passwordHash: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.TAXPAYER })
  userRole: UserRole;

  @Column({ length: 50, unique: true, nullable: true })
  governmentId: string;

  @CreateDateColumn()
  dateCreated: Date;

  @OneToMany(() => Project, (project) => project.createdBy)
  projects: Project[];

  @OneToMany(() => DeliveryEvidence, (evidence) => evidence.uploadedBy)
  uploadedEvidence: DeliveryEvidence[];

  @OneToMany(() => AnomalyReport, (report) => report.submittedBy)
  reports: AnomalyReport[];
}
