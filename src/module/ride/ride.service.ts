import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Ride } from './entities/ride.entity';
import { In, Repository } from 'typeorm';
import { CreateRideDto } from './dto/create-ride.dto';
import { RpcException } from '@nestjs/microservices';
import {
  BAD_REQUEST,
  CONFLICT,
  NOT_FOUND,
} from 'src/common/constants/exeption-name';
import { RideStatus } from './enums/ride-status.enum';
import { DriverService } from '../driver/driver.service';

@Injectable()
export class RideService {
  constructor(
    @InjectRepository(Ride) private readonly rideRepository: Repository<Ride>,
    private readonly driverService: DriverService,
  ) {}

  async create(dto: CreateRideDto) {
    const isExist = await this.rideRepository.findOne({
      where: {
        passengerId: dto.passengerId,
        status: In([
          RideStatus.REQUESTED,
          RideStatus.CREATED,
          RideStatus.ACCEPTED,
        ]),
      },
    });

    if (isExist) throw new RpcException(CONFLICT);

    const newRide = this.rideRepository.create({
      ...dto,
      status: RideStatus.REQUESTED,
      price: Math.floor(Math.random() * 100_000),
      driverId: null,
    });

    return await this.rideRepository.save(newRide);
  }

  private async findOneByID(rideId: number) {
    const ride = await this.rideRepository.findOne({ where: { id: rideId } });
    if (!ride) throw new RpcException(NOT_FOUND);
    return ride;
  }

  private async findOneByIDAndDriverID(rideId: number, driverId: number) {
    const ride = await this.rideRepository.findOne({
      where: { id: rideId, driverId },
    });
    if (!ride) throw new RpcException(NOT_FOUND);
    return ride;
  }

  private async findOneByIDAndPassengerID(rideId: number, passengerId: number) {
    const ride = await this.rideRepository.findOne({
      where: { id: rideId, passengerId },
    });
    if (!ride) throw new RpcException(NOT_FOUND);
    return ride;
  }

  async accepted(rideId: number, driverId: number) {
    const driverIsExist = await this.driverService.findOneByUserId(driverId);
    if (!driverIsExist) throw new RpcException(NOT_FOUND);
    const ride = await this.findOneByID(rideId);
    if (ride.status !== RideStatus.CREATED) throw new RpcException(BAD_REQUEST);
    ride.status = RideStatus.ACCEPTED;
    ride.driverId = driverId;
    return this.rideRepository.save(ride);
  }

  async complete(rideId: number, driverId: number) {
    const driverIsExist = await this.driverService.findOneByUserId(driverId);
    if (!driverIsExist) throw new RpcException(NOT_FOUND);
    const ride = await this.findOneByIDAndDriverID(rideId, driverId);

    ride.status = RideStatus.COMPLETE;
    return this.rideRepository.save(ride);
  }

  async canceled(rideId: number, driverId: number) {
    const driverIsExist = await this.driverService.findOneByDriverId(driverId);
    if (!driverIsExist) throw new RpcException(NOT_FOUND);
    const ride = await this.findOneByIDAndDriverID(rideId, driverId);
    if (ride.status !== RideStatus.ACCEPTED)
      throw new RpcException(BAD_REQUEST);
    ride.status = RideStatus.CANCELED;
    return this.rideRepository.save(ride);
  }

  async created(rideId: number, passengerId: number) {
    const ride = await this.findOneByIDAndPassengerID(rideId, passengerId);
    if (ride.status !== RideStatus.REQUESTED)
      throw new RpcException(BAD_REQUEST);
    ride.status = RideStatus.CREATED;
    return this.rideRepository.save(ride);
  }
}
