import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { Driver } from 'src/module/driver/entities/driver.entity';
import { Ride } from 'src/module/ride/entities/ride.entity';
import { Vehicle } from 'src/module/vehicle/entities/vehicle.entity';

export const typeOrmConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: 'mysql',
    host: configService.get<string>('TAXI_DB_HOST'),
    port: parseInt(configService.get<string>('TAXI_DB_PORT') ?? '3306', 10),
    username: configService.get<string>('TAXI_DB_USER'),
    password: configService.get<string>('TAXI_DB_PASSWORD'),
    database: configService.get<string>('TAXI_DB_NAME'),
    entities: [Driver, Vehicle,Ride],
    synchronize: true,
  }),
};
