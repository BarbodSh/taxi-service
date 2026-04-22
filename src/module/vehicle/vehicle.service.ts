import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './entities/vehicle.entity';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { RpcException } from '@nestjs/microservices';
import { CONFLICT, NOT_FOUND } from 'src/common/constants/exeption-name';
import { DriverService } from '../driver/driver.service';

@Injectable()
export class VehicleService {
  constructor(
    @InjectRepository(Vehicle)
    private vehicleRepository: Repository<Vehicle>,
    private readonly driverService: DriverService,
  ) {}

  async create(createVehicleDto: CreateVehicleDto): Promise<Vehicle> {
    const { userId, ...createData } = createVehicleDto;
    const driver = await this.driverService.findOneByUserId(userId);
    const isExist = await this.vehicleRepository.findOne({
      where: { plateNumber: createVehicleDto.plateNumber },
    });
    if (isExist) throw new RpcException(CONFLICT);
    const vehicle = this.vehicleRepository.create({ driver, ...createData });
    return await this.vehicleRepository.save(vehicle);
  }

  async findOne(id: number): Promise<Vehicle> {
    const vehicle = await this.vehicleRepository.findOne({ where: { id } });
    if (!vehicle) {
      throw new RpcException(NOT_FOUND);
    }
    return vehicle;
  }

  async findByDriverId(driverId: number): Promise<Vehicle[]> {
    return await this.vehicleRepository.find({
      where: { driver: { id: driverId } },
    });
  }

  async update(
    id: number,
    updateVehicleDto: UpdateVehicleDto,
  ): Promise<Vehicle> {
    const vehicle = await this.findOne(id);
    Object.assign(vehicle, updateVehicleDto);
    const updatedVehicle = await this.vehicleRepository.save(vehicle);
    return updatedVehicle;
  }

  async remove(id: string) {
    const result = await this.vehicleRepository.delete(id);
    if (result.affected === 0) {
      throw new RpcException(NOT_FOUND);
    }
    return 'remove vehicle is successfully';
  }
}
