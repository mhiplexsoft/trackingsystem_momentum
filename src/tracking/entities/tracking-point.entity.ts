import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  PrimaryColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('tracking_points')
export class TrackingPoint {
  @PrimaryGeneratedColumn()
  id: number;

  @PrimaryColumn({ type: 'timestamptz' })
  createdAt: Date;

  @Column('varchar')
  driverId: string;

  @Column('integer')
  tripId: number;

  @Column('double precision')
  latitude: number;

  @Column('double precision')
  longitude: number;
}

