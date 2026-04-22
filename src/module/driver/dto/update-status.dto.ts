import { IsEnum, IsNotEmpty, IsNumber } from 'class-validator';
import { DriverStatus } from '../enums/driver-status.enum';

export class UpdateStatusDto {
  @IsNotEmpty({ message: 'status is required' })
  @IsEnum(DriverStatus)
  status: DriverStatus;

  @IsNotEmpty({ message: 'userId is required' })
  @IsNumber({}, { message: 'userId must be a number' })
  driverId: number;
}
