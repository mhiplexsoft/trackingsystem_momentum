// import { Inject, Injectable } from "@nestjs/common";
// import { Repository } from "typeorm";
// import { TrackingPoint } from "./entities/tracking-point.entity";
// import { InjectRepository } from "@nestjs/typeorm";
// import { CACHE_MANAGER } from '@nestjs/cache-manager';
// import { Cache } from 'cache-manager';

// @Injectable()
// export class TrackingService {
//   constructor(
//     @InjectRepository(TrackingPoint)
//     private trackingRepo: Repository<TrackingPoint>,
//   ) {}

//   async saveLocation(payload: {
//     driverId: string;
//     tripId: number;
//     latitude: number;
//     longitude: number;
//   }) {
//     const point = this.trackingRepo.create(
//       {
//     driverId: payload.driverId,
//     tripId: payload.tripId,
//     latitude: payload.latitude,
//     longitude: payload.longitude,
//     createdAt: new Date(), // ← THIS IS CRITICAL
//   }
//     );
//     await this.trackingRepo.save(point);

//     await this.cache.set(
//     `driver:${payload.driverId}:latest`,
//     {
//       driverId: payload.driverId,
//       tripId: payload.tripId,
//       latitude: payload.latitude,
//       longitude: payload.longitude,
//       createdAt: point.createdAt,
//     },
//     10, // TTL seconds
//   );

//   return point;
//   }

  // async getLiveLocationsOfAllDrivers() {
    
  //   return this.trackingRepo.query(`
  //     SELECT DISTINCT ON ("driverId")
  //       id,
  //       "driverId",
  //       "tripId",
  //       latitude,
  //       longitude,
  //       "createdAt"
  //     FROM tracking_points
  //     ORDER BY "driverId", "createdAt" DESC;
  //   `);
  // }



//   async getLiveLocationByDriver(driverId: string) {
//     return this.trackingRepo.findOne({
//       where: { driverId },
//       order: { createdAt: 'DESC' },
//     });
//   }

//   async getDriverHistory(
//     driverId: number,
//     from: string,
//     to: string,
//   ) {
//     return this.trackingRepo.query(
//       `
//       SELECT *
//       FROM tracking_points
//       WHERE "driverId" = $1
//         AND "createdAt" BETWEEN $2 AND $3
//       ORDER BY "createdAt" ASC
//       `,
//       [driverId, from, to],
//     );
//   }

//   async getTripHistory(
//     tripId: number,
//     from: string,
//     to: string,
//   ) {
//     return this.trackingRepo.query(
//       `
//       SELECT *
//       FROM tracking_points
//       WHERE "tripId" = $1
//         AND "createdAt" BETWEEN $2 AND $3
//       ORDER BY "createdAt" ASC
//       `,
//       [tripId, from, to],
//     );
//   }



// }








// redis implementation
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Cache } from 'cache-manager';
import { Repository } from 'typeorm';
import { TrackingPoint } from './entities/tracking-point.entity';

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(TrackingPoint)
    private trackingRepo: Repository<TrackingPoint>,
    @Inject(CACHE_MANAGER) 
    private cache: Cache,
  ) {}

  async saveLocation(payload: {
    driverId: string;
    tripId: number;
    latitude: number;
    longitude: number;
  }) {
    const point = this.trackingRepo.create({
      driverId: payload.driverId,
      tripId: payload.tripId,
      latitude: payload.latitude,
      longitude: payload.longitude,
      createdAt: new Date(),
    });

    await this.trackingRepo.save(point);

    await this.cache.set(
      `driver:${payload.driverId}:latest`,
      {
        driverId: payload.driverId,
        tripId: payload.tripId,
        latitude: payload.latitude,
        longitude: payload.longitude,
        createdAt: point.createdAt,
      },
      10,
    );

    return point;
  }


  async getLiveLocationsOfAllDrivers() {
    
    return this.trackingRepo.query(`
      SELECT DISTINCT ON ("driverId")
        id,
        "driverId",
        "tripId",
        latitude,
        longitude,
        "createdAt"
      FROM tracking_points
      ORDER BY "driverId", "createdAt" DESC;
    `);
  }

  async getLiveLocationByDriver(driverId: string) {
    return (
      (await this.cache.get(`driver:${driverId}:latest`)) ||
      this.trackingRepo.findOne({
        where: { driverId },
        order: { createdAt: 'DESC' },
      })
    );
  }

  async getDriverHistory(driverId: number, from: string, to: string) {
    return this.trackingRepo.query(
      `
      SELECT *
      FROM tracking_points
      WHERE "driverId" = $1
        AND "createdAt" BETWEEN $2 AND $3
      ORDER BY "createdAt" ASC
      `,
      [driverId, from, to],
    );
  }

  async getTripHistory(tripId: number, from: string, to: string) {
    return this.trackingRepo.query(
      `
      SELECT *
      FROM tracking_points
      WHERE "tripId" = $1
        AND "createdAt" BETWEEN $2 AND $3
      ORDER BY "createdAt" ASC
      `,
      [tripId, from, to],
    );
  }
}
