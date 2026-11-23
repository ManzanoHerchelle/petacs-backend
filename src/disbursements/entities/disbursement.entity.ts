import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { Vendor } from '../../vendors/entities/vendor.entity';
import { DeliveryEvidence } from '../../delivery-evidence/entities/delivery-evidence.entity';

@Entity('disbursements')
export class Disbursement {
  @PrimaryGeneratedColumn()
  disbursementId: number;

  @Column()
  projectId: number;

  @Column()
  vendorId: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amountReleased: number;

  @Column({ type: 'datetime' })
  releaseDate: Date;

  @Column({ length: 100, unique: true })
  bankReferenceNumber: string;

  @ManyToOne(() => Project, (project) => project.disbursements, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @ManyToOne(() => Vendor, (vendor) => vendor.disbursements, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'vendorId' })
  vendor: Vendor;

  @OneToMany(() => DeliveryEvidence, (evidence) => evidence.disbursement)
  evidence: DeliveryEvidence[];
}
