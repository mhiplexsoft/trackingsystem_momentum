import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { TrackingModule } from './tracking/tracking.module';
import { TripEventsModule } from './trips/trips.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtWsGuard } from './auth/jwt-ws.guard';
import { RedisModule } from './redis.module';

// import { TripEventsModule } from './trip-events/trip-events.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'sql123',
      database: 'tracking_db',
      autoLoadEntities: true,
      synchronize: true, // dev only
    }),
    RedisModule,
    TrackingModule,
    TripEventsModule,
  ],
})
export class AppModule {}

