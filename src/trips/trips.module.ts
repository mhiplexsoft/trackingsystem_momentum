import { TypeOrmModule } from "@nestjs/typeorm";
import { TripEvent } from "./entities/trip-event.entity";
import { TripEventsController } from "./trips.controller";
import { TripEventsService } from "./trips.service";
import { Module } from "@nestjs/common";

@Module({
  imports: [TypeOrmModule.forFeature([TripEvent])],
  controllers: [TripEventsController],
  providers: [TripEventsService],
})
export class TripEventsModule {}