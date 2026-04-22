import { Driver } from 'src/module/driver/entities/driver.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';



@Entity()
export class Vehicle {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false, length: 100 })
  model: string;

  @Column({ nullable: false, length: 50 })
  plateNumber: string;

  @Column({ nullable: true, length: 100 })
  color?: string;

  @ManyToOne(() => Driver, (driver) => driver.vehicles)
  @JoinColumn({ name: 'driverId' })
  driver: Driver;
}
