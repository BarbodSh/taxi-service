import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateRideDto {
  @IsNumber({}, { message: 'passenfer id is number' })
  @IsNotEmpty({ message: 'passenger id is required' })
  passengerId: number;

  @IsNumber({}, { message: 'passenfer id is number' })
  @IsNotEmpty({ message: 'passenger id is required' })
  pickupLatitude: number;

  @IsNumber({}, { message: 'passenfer id is number' })
  @IsNotEmpty({ message: 'passenger id is required' })
  pickupLongitude: number;

  @IsNumber({}, { message: 'passenfer id is number' })
  @IsNotEmpty({ message: 'passenger id is required' })
  destinationLatitude: number;

  @IsNumber({}, { message: 'passenfer id is number' })
  @IsNotEmpty({ message: 'passenger id is required' })
  destinationLongitude: number;
}
