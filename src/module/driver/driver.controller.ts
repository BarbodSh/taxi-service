import { Controller } from '@nestjs/common';
import { DriverService } from './driver.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UpdateStatusDto } from './dto/update-status.dto';

@Controller()
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  @MessagePattern({ cmd: 'driver_register' })
  async register(@Payload() userId: number) {
    return await this.driverService.registerDriver(userId);
  }

  @MessagePattern({ cmd: 'driver_update_status' })
  async updateStatus(@Payload() dto: UpdateStatusDto) {
    return await this.driverService.updateStatus(dto);
  }

  @MessagePattern({ cmd: 'driver_verify' })
  async verify(@Payload() driverId: number) {
    return await this.driverService.verifyDriver(driverId);
  }
}
