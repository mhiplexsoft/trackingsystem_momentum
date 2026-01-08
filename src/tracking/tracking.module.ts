import { Module } from "@nestjs/common";
import { TrackingPoint } from "./entities/tracking-point.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TrackingService } from "./tracking.service";
import { TrackingGateway } from "./tracking.gateway";
import { JwtWsGuard } from "src/auth/jwt-ws.guard";
import { JwtService } from "@nestjs/jwt";
import { TrackingController } from "./tracking.controller";

@Module({
  imports: [TypeOrmModule.forFeature([TrackingPoint]),
],
  controllers: [TrackingController],
  providers: [JwtService,JwtWsGuard,TrackingGateway, TrackingService],
})
export class TrackingModule {}
