import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class CreateVehicleDto {
  @IsString({ message: 'model is string' })
  @IsNotEmpty({ message: 'model is required' })
  model: string;

  @IsString({ message: 'plate number is string' })
  @IsNotEmpty({ message: 'plate number is required' })
  plateNumber: string;

  @IsString({ message: 'color is string' })
  @IsNotEmpty({ message: 'color is required' })
  color?: string;

  @IsNumber()
  @IsNotEmpty()
  userId: number;
}
