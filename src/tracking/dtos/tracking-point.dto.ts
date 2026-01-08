import { IsString,IsNumber } from 'class-validator';
export class TrackingPointDTO {

    @IsNumber()
  driverId: number;

  @IsNumber()
  tripId: number;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;
}