import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { RideStatus } from '../enums/ride-status.enum';

@Entity()
export class Ride {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  passengerId: number;

  @Column({ type: 'int', nullable: true })
  driverId: number | null;

  @Column()
  pickupLatitude: number;

  @Column()
  pickupLongitude: number;

  @Column()
  destinationLatitude: number;

  @Column()
  destinationLongitude: number;

  @Column({ type: 'int', nullable: true })
  price: number | null;

  @Column({
    type: 'enum',
    enum: RideStatus,
    default: RideStatus.REQUESTED,
  })
  status: RideStatus;

  @CreateDateColumn()
  createdAt: Date;
}
