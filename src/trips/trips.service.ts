import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TripEvent } from "./entities/trip-event.entity";

@Injectable()
export class TripEventsService {
  constructor(
    @InjectRepository(TripEvent)
    private repo: Repository<TripEvent>,
  ) {}

  createEvent(data: {
    tripId: string;
    driverId: string;
    status: 'STARTED' | 'STOPPED' | 'ENDED';
  }) {
    const event = this.repo.create(data);
    return this.repo.save(event);
  }
}
