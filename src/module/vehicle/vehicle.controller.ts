import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@Controller()
export class VehicleController {
  private readonly logger = new Logger(VehicleController.name);

  constructor(private readonly vehicleService: VehicleService) {}

  @MessagePattern({ cmd: 'vehicle_register' })
  async create(@Payload() createVehicleDto: CreateVehicleDto): Promise<any> {
    try {
      return await this.vehicleService.create(createVehicleDto);
    } catch (error) {
      throw error;
    }
  }

  @MessagePattern({ cmd: 'vehicle_get_by_id' })
  async getById(@Payload() vehicleId: number): Promise<any> {
    return await this.vehicleService.findOne(vehicleId);
  }

  @MessagePattern({ cmd: 'vehicle_get_by_driver_id' })
  async getByDriverId(@Payload() driverId: number): Promise<any> {
    return await this.vehicleService.findByDriverId(driverId);
  }

   @MessagePattern({ cmd: 'vehicle_update' })
   async update(@Payload() payload: { vehicleId: number; data: UpdateVehicleDto }): Promise<any> {
     return await this.vehicleService.update(payload.vehicleId, payload.data);
   }

   @MessagePattern({ cmd: 'vehicle_remove' })
   async remove(@Payload() vehicleId: string): Promise<any> {
     return await this.vehicleService.remove(vehicleId);
   }
}
