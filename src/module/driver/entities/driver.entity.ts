import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { DriverStatus } from '../enums/driver-status.enum';
import { Vehicle } from 'src/module/vehicle/entities/vehicle.entity';

@Entity('drivers')
export class Driver {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  userId: number;

  @Column({ type: 'enum', enum: DriverStatus, default: 'offline' })
  status: DriverStatus;

  @Column({ type: 'float', default: 0 })
  rating: number;

  @Column({ nullable: true })
  activeShiftId: string;

  @Column({ default: false })
  isVerified: boolean;

  @OneToMany(() => Vehicle, (vehicle) => vehicle.driver)
  vehicles: Vehicle[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
