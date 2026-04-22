import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Driver } from './entities/driver.entity';
import { UpdateStatusDto } from './dto/update-status.dto';
import { RpcException } from '@nestjs/microservices';
import { CONFLICT, NOT_FOUND } from 'src/common/constants/exeption-name';

@Injectable()
export class DriverService {
  constructor(
    @InjectRepository(Driver)
    private readonly driverRepo: Repository<Driver>,
  ) {}

  async registerDriver(userId: number) {
    console.log(userId);
    const isExist = await this.driverRepo.findOne({ where: { userId } });
    if (isExist) throw new RpcException(CONFLICT);
    const driver = this.driverRepo.create({ userId });
    return await this.driverRepo.save(driver);
  }

  async updateStatus(dto: UpdateStatusDto) {
    const driver = await this.findOneByUserId(dto.driverId);
    driver.status = dto.status;
    return await this.driverRepo.save(driver);
  }

  async findOneByUserId(id: number) {
    const driver = await this.driverRepo.findOne({ where: { userId: id } });
    if (!driver) throw new RpcException(NOT_FOUND);
    return driver;
  }

  async findOneByDriverId(id: number) {
    const driver = await this.driverRepo.findOne({ where: { id } });
    if (!driver) throw new RpcException(NOT_FOUND);
    return driver;
  }

  async verifyDriver(driverId: number) {
    const driver = await this.findOneByUserId(driverId);
    driver.isVerified = true;
    return await this.driverRepo.save(driver);
  }
}
