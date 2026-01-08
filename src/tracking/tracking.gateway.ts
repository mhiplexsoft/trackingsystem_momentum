// import {
//   WebSocketGateway,
//   SubscribeMessage,
//   MessageBody,
// } from '@nestjs/websockets';

// import { TrackingService } from './tracking.service';
// import { TrackingPointDTO } from './dtos/tracking-point.dto';

// @WebSocketGateway({
//   cors: { origin: '*' },
// })
// export class TrackingGateway {
//   constructor(private readonly trackingService: TrackingService) {}

//   @SubscribeMessage('trip-location')
//   async handleLocation(@MessageBody() payload:{
//     driverId: any;
//     tripId: any;
//     latitude: any;
//     longitude: any;
//   }) {
//     if(payload==null)
//     {
//       return {
//         status:'connected',
//         serverTime: new Date().toISOString(),

//       }
//     }
//     await this.trackingService.saveLocation({
//       driverId: payload.driverId,
//       tripId: payload.tripId,
//       latitude: payload.latitude,
//       longitude: payload.longitude,
//     });

//     return {
//   status: 'saved',
//   serverTime: new Date().toISOString(),
// };
//   }
// }


import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { TrackingService } from './tracking.service';
import { UseGuards } from '@nestjs/common';
import { JwtWsGuard } from 'src/auth/jwt-ws.guard';

@UseGuards(JwtWsGuard)
@WebSocketGateway({
  cors: { origin: '*' },
})
export class TrackingGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly trackingService: TrackingService) {}

  // 1️⃣ Join driver room (always)
  @SubscribeMessage('join-driver')
  async joinDriver(
    @MessageBody() payload: { driverId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const room = `driver:${payload.driverId}`;
    await client.join(room);

    return {
      status: 'joined-driver',
      room,
      serverTime: new Date().toISOString(),
    };
  }

  // 2️⃣ Join trip room (when trip starts)
  @SubscribeMessage('join-trip')
  async joinTrip(
    @MessageBody() payload: { tripId: number },
    @ConnectedSocket() client: Socket,
  ) {
    const room = `trip:${payload.tripId}`;
    await client.join(room);

    return {
      status: 'joined-trip',
      room,
      serverTime: new Date().toISOString(),
    };
  }

  // 3️⃣ Leave trip room (when trip ends)
  @SubscribeMessage('leave-trip')
  async leaveTrip(
    @MessageBody() payload: { tripId: number },
    @ConnectedSocket() client: Socket,
  ) {
    const room = `trip:${payload.tripId}`;
    await client.leave(room);

    return {
      status: 'left-trip',
      room,
      serverTime: new Date().toISOString(),
    };
  }

  // 4️⃣ Location update
  @SubscribeMessage('trip-location')
  async handleLocation(
    @MessageBody() payload: {
      driverId: string;
      tripId?: number;
      latitude: number;
      longitude: number;
    },
      @ConnectedSocket() client: Socket,

  ) {
    // 1️⃣ Get authenticated user from JWT
    const user = client.data.user;

    const driverId = user.uid; // or user.sub depending on token


    // Save always
    await this.trackingService.saveLocation({
      driverId: payload.driverId,
      tripId: payload.tripId ?? 0,
      latitude: payload.latitude,
      longitude: payload.longitude,
    });

    // Emit to driver room
    this.server
      .to(`driver:${payload.driverId}`)
      .emit('driver-location', payload);

    // Emit to trip room if active trip
    if (payload.tripId) {
      this.server
        .to(`trip:${payload.tripId}`)
        .emit('trip-location', payload);
    }

    return {
      status: 'saved',
      serverTime: new Date().toISOString(),
    };
  }
}
