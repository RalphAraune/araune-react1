import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CarService {

  constructor(private prisma: PrismaService) {}

  async getCars() {
    return this.prisma.car.findMany();
  }

  async addCar(data: any) {
    return this.prisma.car.create({
      data,
    });
  }
}