import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ride } from './entities/ride.entity';
import { RideService } from './ride.service';
import { RideController } from './ride.controller';
import { DriverModule } from '../driver/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Ride]), DriverModule],
  controllers: [RideController],
  providers: [RideService],
})
export class RideModule {}
