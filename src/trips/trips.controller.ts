import { Body, Controller, Post } from "@nestjs/common";
import { TripEventsService } from "./trips.service";

@Controller('trip-events')
export class TripEventsController {
  constructor(private readonly service: TripEventsService) {}

  @Post()
  create(@Body() body) {
    return this.service.createEvent(body);
  }
}
