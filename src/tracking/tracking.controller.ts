import { Controller, Get, Param, Query } from '@nestjs/common';
import { TrackingService } from './tracking.service';

@Controller('tracking')
export class TrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Get('live/drivers')
  async getAllDriversLive() {
    return this.trackingService.getLiveLocationsOfAllDrivers();
  }

  @Get('live/driver/:driverId')
  async getDriverLive(
    @Param('driverId') driverId: string,
  ) {
    return this.trackingService.getLiveLocationByDriver(driverId);
  }

  @Get('history/driver/:driverId')
  async getDriverHistory(
    @Param('driverId') driverId: number,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    return this.trackingService.getDriverHistory(driverId, from, to);
  }

  @Get('history/trip/:tripId')
  async getTripHistory(
    @Param('tripId') tripId: number,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    return this.trackingService.getTripHistory(tripId, from, to);
  }
}
