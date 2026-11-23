import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Disbursement } from '../../disbursements/entities/disbursement.entity';
import { User } from '../../users/entities/user.entity';

@Entity('delivery_evidence')
export class DeliveryEvidence {
  @PrimaryGeneratedColumn()
  evidenceId: number;

  @Column()
  disbursementId: number;

  @Column()
  uploadedByUserId: number;

  @Column({ length: 255 })
  filePath: string;

  @Column({ length: 100 })
  gpsCoordinates: string;

  @Column({ type: 'datetime' })
  mediaTimestamp: Date;

  @ManyToOne(() => Disbursement, (disbursement) => disbursement.evidence, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'disbursementId' })
  disbursement: Disbursement;

  @ManyToOne(() => User, (user) => user.uploadedEvidence, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'uploadedByUserId' })
  uploadedBy: User;
}
