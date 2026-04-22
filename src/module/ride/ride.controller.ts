import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RideService } from './ride.service';
import { CreateRideDto } from './dto/create-ride.dto';

@Controller()
export class RideController {
  constructor(private readonly service: RideService) {}

  @MessagePattern({ cmd: 'ride_create' })
  async create(@Payload() dto: CreateRideDto) {
    return await this.service.create(dto);
  }

  @MessagePattern({ cmd: 'ride_change_status_accepted' })
  async changeStatusToAccepted(
    @Payload() data: { rideId: number; driverId: number },
  ) {
    return await this.service.accepted(data.rideId, data.driverId);
  }

  @MessagePattern({ cmd: 'ride_change_status_complete' })
  async changeStatusToComplete(
    @Payload() data: { rideId: number; driverId: number },
  ) {
    return await this.service.complete(data.rideId, data.driverId);
  }

  @MessagePattern({ cmd: 'ride_change_status_canceled' })
  async changeStatusToCanceled(
    @Payload() data: { rideId: number; driverId: number },
  ) {
    return await this.service.canceled(data.rideId, data.driverId);
  }

  @MessagePattern({ cmd: 'ride_change_status_create' })
  async changeStatusToCreate(
    @Payload() data: { rideId: number; passengerId: number },
  ) {
    return await this.service.created(data.rideId, data.passengerId);
  }
}
