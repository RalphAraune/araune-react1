import { Controller, Get, Post, Body } from '@nestjs/common';
import { CarService } from './car.service';

@Controller('cars')
export class CarController {

  constructor(private carService: CarService) {}

  @Get()
  getCars() {
    return this.carService.getCars();
  }

  @Post()
  addCar(@Body() data: any) {
    return this.carService.addCar(data);
  }
}