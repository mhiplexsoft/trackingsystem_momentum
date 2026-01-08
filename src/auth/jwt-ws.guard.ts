import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Socket } from 'socket.io';
import * as jwt from 'jsonwebtoken';
@Injectable()
export class JwtWsGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

//   async canActivate(context: ExecutionContext): Promise<boolean> {
//     const client: Socket = context.switchToWs().getClient();

//     const token =
//       client.handshake.auth?.token || client.handshake.query?.token;

//     if (!token) {
//       throw new UnauthorizedException('JWT token missing');
//     }

//     try {
//     //   const payload = await this.jwtService.verifyAsync(token);
//     const payload = jwt.decode(token); // does not verify
// client.data.user = payload; // uid is the driverId
//     //   client.data.user = payload; // store for later use
//       return true;
//     } catch (err) {
//       throw new UnauthorizedException('Invalid JWT token');
//     }
//   }


async canActivate(context: ExecutionContext): Promise<boolean> {
    const client: Socket = context.switchToWs().getClient();

    const token =
      client.handshake.auth?.token ||
      client.handshake.query?.token;

    // 🟢 CASE 1: No JWT → allow but attach mock user
    if (!token) {
      client.data.user = {
        uid: null,          // will come from payload instead
        role: 'SIMULATOR',
      };
      return true;
    }

    // 🟢 CASE 2: JWT exists → decode (no verify)
    try {
      const payload: any = jwt.decode(token);

      client.data.user = payload; // must contain uid
      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid JWT token');
    }
  }
}
