import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/typeorm.config';
import { ConfigModule } from '@nestjs/config';
import { DriverModule } from './module/driver/auth.module';
import { VehicleModule } from './module/vehicle/vehicle.module';
import { RideModule } from './module/ride/ride.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync(typeOrmConfig),
    DriverModule,
    VehicleModule,
    RideModule
  ],
})
export class AppModule {}
