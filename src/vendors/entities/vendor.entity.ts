import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Disbursement } from '../../disbursements/entities/disbursement.entity';

export enum ComplianceStatus {
  ACTIVE = 'Active',
  SUSPENDED = 'Suspended',
  BLACKLISTED = 'Blacklisted',
}

@Entity('vendors')
export class Vendor {
  @PrimaryGeneratedColumn()
  vendorId: number;

  @Column({ length: 20, unique: true })
  taxIdentificationNumber: string;

  @Column({ length: 200 })
  businessName: string;

  @Column({ length: 30 })
  bankAccountNumber: string;

  @Column({ type: 'enum', enum: ComplianceStatus, default: ComplianceStatus.ACTIVE })
  complianceStatus: ComplianceStatus;

  @OneToMany(() => Disbursement, (disbursement) => disbursement.vendor)
  disbursements: Disbursement[];
}
